const http = require("../../api/http.js")
const {
    detail,
    option,
    update,
    add,
    list,
    follow,
    faceMatch,
    session,
    rubbish,
    levelOption,
    baiduIdentify
} = require("../../api/index.js")
const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")
const moment = require("moment")
Page({
    /**
     * 页面的初始数据
     */
    data: {
        baseUrl: wx.getStorageSync('baseUrl') + '/',
        userInfo:{},
        sessionReadArr: [],
        detailList: null,
        id: "",
        cross: "",
        ruleForm: {
            yonghuming: '',
            mima: '',
            xingming: '',
            xingbie: '',
            touxiang: '',
            nianling: 0,
            shoujihao: '',
        },
        xingbieOptions: [],
        xingbieIndex: 0,
        disabledForm: {
		    yonghuming : false,
		    mima : false,
		    xingming : false,
		    xingbie : false,
		    touxiang : false,
		    nianling : false,
		    shoujihao : false,
        },
    },
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
        await this.initData()
        let table = wx.getStorageSync("nowTable");
        if (options.refid) {// 如果上一级页面传递了关联id
            this.setData({
                ['ruleForm.refid']:options.refid,
            })
        }
        // 如果是更新操作
        if (options.id) {
            this.setData({
                ['ruleForm.id']:options.id,
            })
            // 获取信息
            let res = await http.get(`/yonghu/info/${this.data.ruleForm.id}`)
            this.setData({
                ruleForm:res.data,
            })
        }else if(options.cross) {
            this.setData({
                cross:options.cross,
            })
            var obj = wx.getStorageSync('crossObj');
            for (var o in obj) {
                if (o == 'yonghuming') {
                    this.setData({
                        ['ruleForm.yonghuming']:obj[o],
                        ['disabledForm.yonghuming']:true,
                    })
                    continue;
                }
                if (o == 'mima') {
                    this.setData({
                        ['ruleForm.mima']:obj[o],
                        ['disabledForm.mima']:true,
                    })
                    continue;
                }
                if (o == 'xingming') {
                    this.setData({
                        ['ruleForm.xingming']:obj[o],
                        ['disabledForm.xingming']:true,
                    })
                    continue;
                }
                if (o == 'xingbie') {
                    this.setData({
                        ['ruleForm.xingbie']:obj[o],
                        ['disabledForm.xingbie']:true,
                    })
                    continue;
                }
                if (o == 'touxiang') {
                    this.setData({
                        ['ruleForm.touxiang']:obj[o].split(",")[0],
                        ['disabledForm.touxiang']:true,
                    })
                    continue;
                }
                if (o == 'nianling') {
                    this.setData({
                        ['ruleForm.nianling']:obj[o],
                        ['disabledForm.nianling']:true,
                    })
                    continue;
                }
                if (o == 'shoujihao') {
                    this.setData({
                        ['ruleForm.shoujihao']:obj[o],
                        ['disabledForm.shoujihao']:true,
                    })
                    continue;
                }
            }
        }
    },
    onShow(){
    },
    async initData(){
        await getApp().getUserInfo()
        this.setData({
            userInfo:getApp().globalData.userInfo,
        })
        // 下拉框
        this.setData({
            xingbieOptions:"男,女".split(',')
        })
    },
    // 下拉变化
    xingbieChange(e) {
        this.setData({
            [`ruleForm.xingbie`] : this.data.xingbieOptions[this.data.xingbieIndex]
        })
    },
    uploadtouxiang() {
        wx.chooseMedia({
            count: 1,
            sizeType: ['compressed'],
            success: async (res) => {
                // 上传
                wx.uploadFile({
                    url: `${this.data.baseUrl}file/upload`,
                    filePath: res.tempFiles[0].tempFilePath,
                    name: 'file',
                    header: {
                        'Token': wx.getStorageSync('token')
                    },
                    success: (uploadFileRes) => {
                        let result = JSON.parse(uploadFileRes.data);
                        if (result.code == 0) {
                            this.setData({
                                [`ruleForm.touxiang`]: 'file/' + result.file
                            })
                            wx.showToast({
                                title: '上传成功',
                            });
                        } else {
                            wx.showToast({
                                title: result.msg,
                                icon: 'none',
                                duration: 2000
                            });
                        }
                    }
                })
            }
        })
    },
    async onSubmitTap() {
        //跨表计算判断
        var obj;
        //表单校验
        if(!this.validate()){
            return
        }
        var crossuserid;
        var crossrefid;
        var crossoptnum;
        if(this.data.cross){
            wx.setStorageSync('crossCleanType', true);
            var statusColumnName = wx.getStorageSync('statusColumnName');
            var statusColumnValue = wx.getStorageSync('statusColumnValue');
            if (statusColumnName != '') {
                if (!obj) {
                    obj = wx.getStorageSync('crossObj');
                }
                if (!statusColumnName.startsWith("[")) {
                    for (var o in obj) {
                        if (statusColumnName==o){
                            obj[o] = statusColumnValue;
                        }
                    }
                    var table = wx.getStorageSync('crossTable');
                    await update(table, obj)
                } else {
                    crossuserid = getApp().globalData.userInfo.id
                    crossrefid =  obj['id']
                    crossoptnum = wx.getStorageSync('statusColumnName');
                    crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                }
            }
        }
        if(crossrefid && crossuserid){
            this.data.ruleForm['crossuserid'] = crossuserid;
            this.data.ruleForm['crossrefid'] = crossrefid;
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
            let res = await http.get(`/yonghu/page`,{
                data:params
            })
            if (res.data.total >= crossoptnum) {
                wx.showToast({
                    title:wx.getStorageSync('crossTips'),
                    icon: 'none'
                })
                wx.removeStorageSync('crossCleanType');
                return false;
            }else{
                let submit_res = {}
                if (this.data.ruleForm.id) {
                    submit_res = await update(`yonghu`, this.data.ruleForm)
                } else {
                    submit_res = await add(`yonghu`,this.data.ruleForm)
                }
                if(submit_res.code==0){
                    wx.showToast({
                        title:'提交成功',
                    })
                    setTimeout(()=>{
                        wx.navigateBack()
                    },1500)
                }else{
                    wx.showToast({
                        icon:'error',
                        title:'提交失败',
                    })
                }
            }
        }else {
            let submit_res = {}
            if (this.data.ruleForm.id) {
                submit_res = await update(`yonghu`, this.data.ruleForm)
            }else{
                submit_res = await add(`yonghu`, this.data.ruleForm)
            }
            if(submit_res.code==0){
                wx.showToast({
                    title:'提交成功',
                })
                setTimeout(()=>{
                    wx.navigateBack()
                },1500)
            }else{
                wx.showToast({
                    icon:'error',
                    title:'提交失败',
                })
            }
        }
    },
    validate(){
        if(this.data.ruleForm.yonghuming == null || this.data.ruleForm.yonghuming === ''){
            wx.showToast({
                icon: "none",
                title: `用户名不能为空`,
            })
            return false
        }
        if(this.data.ruleForm.mima == null || this.data.ruleForm.mima === ''){
            wx.showToast({
                icon: "none",
                title: `密码不能为空`,
            })
            return false
        }
        if(this.data.ruleForm.xingming == null || this.data.ruleForm.xingming === ''){
            wx.showToast({
                icon: "none",
                title: `姓名不能为空`,
            })
            return false
        }
        if(!utils.validator.isIntNumber(this.data.ruleForm.nianling)){
            wx.showToast({
                icon: "none",
                title: `年龄应输入整数`,
            })
            return false
        }
        if(!utils.validator.isMobile(this.data.ruleForm.shoujihao)){
            wx.showToast({
                icon: "none",
                title: `手机号应输入手机格式`,
            })
            return false
        }
        return true
    },
    //true|false切换
    toggle(e){
        const { key } = e.currentTarget.dataset
        this.setData({
            [`${key}`]:!this.data[key]
        })
    },
    valueChange(e){
        this.setData({
            [`${e.target.dataset.key}`]:e.detail.value
        })
    },
})