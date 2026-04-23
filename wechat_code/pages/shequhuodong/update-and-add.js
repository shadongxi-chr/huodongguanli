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
            huodongmingcheng: '',
            tupian: '',
            huodongleixing: '',
            huodongshijian: '',
            reversetime: '',
            huodongdidian: '',
            hudonghuanjie: '',
            zhuyishixiang: '',
            huodongliucheng: '',
            huodongzhuangtai: '',
        },
        huodongleixingOptions: [],
        huodongleixingIndex: 0,
        huodongshijianFormatter(day){   //可对每个日期做特殊处理
            return day;
        },
        huodongzhuangtaiOptions: [],
        huodongzhuangtaiIndex: 0,
        disabledForm: {
		    huodongmingcheng : false,
		    tupian : false,
		    huodongleixing : false,
		    huodongshijian : false,
		    reversetime : false,
		    huodongdidian : false,
		    hudonghuanjie : false,
		    zhuyishixiang : false,
		    huodongliucheng : false,
		    huodongzhuangtai : false,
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
            let res = await http.get(`/shequhuodong/info/${this.data.ruleForm.id}`)
            this.setData({
                ruleForm:res.data,
            })
        }else if(options.cross) {
            this.setData({
                cross:options.cross,
            })
            var obj = wx.getStorageSync('crossObj');
            for (var o in obj) {
                if (o == 'huodongmingcheng') {
                    this.setData({
                        ['ruleForm.huodongmingcheng']:obj[o],
                        ['disabledForm.huodongmingcheng']:true,
                    })
                    continue;
                }
                if (o == 'tupian') {
                    this.setData({
                        ['ruleForm.tupian']:obj[o].split(",")[0],
                        ['disabledForm.tupian']:true,
                    })
                    continue;
                }
                if (o == 'huodongleixing') {
                    this.setData({
                        ['ruleForm.huodongleixing']:obj[o],
                        ['disabledForm.huodongleixing']:true,
                    })
                    continue;
                }
                if (o == 'huodongshijian') {
                    this.setData({
                        ['ruleForm.huodongshijian']:obj[o],
                        ['disabledForm.huodongshijian']:true,
                    })
                    continue;
                }
                if (o == 'reversetime') {
                    this.setData({
                        ['ruleForm.reversetime']:obj[o],
                        ['disabledForm.reversetime']:true,
                    })
                    continue;
                }
                if (o == 'huodongdidian') {
                    this.setData({
                        ['ruleForm.huodongdidian']:obj[o],
                        ['disabledForm.huodongdidian']:true,
                    })
                    continue;
                }
                if (o == 'hudonghuanjie') {
                    this.setData({
                        ['ruleForm.hudonghuanjie']:obj[o],
                        ['disabledForm.hudonghuanjie']:true,
                    })
                    continue;
                }
                if (o == 'zhuyishixiang') {
                    this.setData({
                        ['ruleForm.zhuyishixiang']:obj[o],
                        ['disabledForm.zhuyishixiang']:true,
                    })
                    continue;
                }
                if (o == 'huodongliucheng') {
                    this.setData({
                        ['ruleForm.huodongliucheng']:obj[o],
                        ['disabledForm.huodongliucheng']:true,
                    })
                    continue;
                }
                if (o == 'huodongzhuangtai') {
                    this.setData({
                        ['ruleForm.huodongzhuangtai']:obj[o],
                        ['disabledForm.huodongzhuangtai']:true,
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
        http.get(`/option/huodongleixing/huodongleixing`).then(res=>{
            this.setData({
                huodongleixingOptions:["请选择活动类型",...res.data]
            })
        })
        // 下拉框
        this.setData({
            huodongzhuangtaiOptions:"报名中,正在进行,活动结束".split(',')
        })
    },
    // 下拉变化
    huodongleixingChange(e) {
        this.setData({
            [`ruleForm.huodongleixing`] : this.data.huodongleixingOptions[this.data.huodongleixingIndex]
        })
    },
    // 下拉变化
    huodongzhuangtaiChange(e) {
        this.setData({
            [`ruleForm.huodongzhuangtai`] : this.data.huodongzhuangtaiOptions[this.data.huodongzhuangtaiIndex]
        })
    },
    uploadtupian() {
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
                                [`ruleForm.tupian`]: 'file/' + result.file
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
    huodongshijianChange(e) {
        this.setData({
            [`ruleForm.huodongshijian`]: moment(e.detail).format('YYYY-MM-DD'),
        })
        this.toggle(e)
    },
    onreversetimeTap() {
        if(this.data.disabledForm.reversetime){
            return
        }
        this.setData({
            showreversetime: true,
        })
    },
    reversetimeChange(e) {
            this.setData({
                [`ruleForm.reversetime`]: e.detail.data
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
            let res = await http.get(`/shequhuodong/page`,{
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
                    submit_res = await update(`shequhuodong`, this.data.ruleForm)
                } else {
                    submit_res = await add(`shequhuodong`,this.data.ruleForm)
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
                submit_res = await update(`shequhuodong`, this.data.ruleForm)
            }else{
                submit_res = await add(`shequhuodong`, this.data.ruleForm)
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
    editorChange(e){
        this.setData({
            [`${e.target.dataset.key}`]:e.detail
        })
    },
    validate(){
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