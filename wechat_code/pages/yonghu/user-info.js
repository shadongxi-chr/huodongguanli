const dateUtils = require('../../utils/defautils')
const {
    SendverificationCode,
    option,
    follow, wxbind, wxunbind
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
    update,
    session
} = require('../../api/index.js')
const utils = require("../../utils/index.js")
const moment = require("moment")
const http = require("../../api/http.js")
Page({
    data:{
        baseUrl: wx.getStorageSync('baseUrl') + '/',
        code:'',
        openid:'',
        tableName:wx.getStorageSync('nowTable'),
        userInfo:{},
        xingbieOptions:[],
        xingbieIndex:0,
        disabledForm: {
            yonghuming : true,
            mima : true,
		    xingming : false,
		    xingbie : false,
		    touxiang : false,
		    nianling : false,
		    shoujihao : false,
        },
        registerContainerClass:"",
    },
    async onLoad(){
        wx.login({
            provider:'weixin',
            success: (res) => {
                if (res.code) {
                    this.setData({
                        code:res.code
                    });
                }
            }
        });
        let res = await getApp().getUserInfo()
        this.setData({
            openid:res.data.openid,
            userInfo:getApp().globalData.userInfo
        })
        this.initData()
    },
    async initData(){
        // 下拉框
        this.setData({
            xingbieOptions:"男,女".split(',')
        })
    },
    // 下拉变化
    xingbieChange(e) {
        this.setData({
            [`userInfo.xingbie`] : this.data.xingbieOptions[this.data.xingbieIndex]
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
                                [`userInfo.touxiang`]: 'file/' + result.file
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
    quitTap(){
        const baseUrl = wx.getStorageSync('baseUrl')
        wx.clearStorageSync();
        wx.setStorageSync('baseUrl', baseUrl)
        wx.reLaunch({
            url:"/pages/login/login"
        });
    },
    async saveTap(){
        //表单校验
        if(!this.validate()){
            return
        }
        const res = await update(wx.getStorageSync('nowTable'), this.data.userInfo)
        if (res.code==0) {
            const res1 = await session(wx.getStorageSync('nowTable'))
            if (res1.code==0) {
                getApp().globalData.userInfo = res1.data
                wx.showToast({
                    title:"保存成功",
                })
                setTimeout(()=>{
                    wx.navigateBack()
                },500)
            }
        } else {
            wx.showToast({
                title:res.msg,
                icon:"none"
            })
        }
    },
    validate(){
        if(this.data.userInfo.yonghuming == null || this.data.userInfo.yonghuming === ''){
            wx.showToast({
                icon: "none",
                title: `用户名不能为空`,
            })
            return false
        }
        if(this.data.userInfo.mima == null || this.data.userInfo.mima === ''){
            wx.showToast({
                icon: "none",
                title: `密码不能为空`,
            })
            return false
        }
        if(this.data.userInfo.xingming == null || this.data.userInfo.xingming === ''){
            wx.showToast({
                icon: "none",
                title: `姓名不能为空`,
            })
            return false
        }
        if(!utils.validator.isIntNumber(this.data.userInfo.nianling)){
            wx.showToast({
                icon: "none",
                title: `年龄应输入整数`,
            })
            return false
        }
        if(!utils.validator.isMobile(this.data.userInfo.shoujihao)){
            wx.showToast({
                icon: "none",
                title: `手机号应输入手机格式`,
            })
            return false
        }
        return true
    },
    valueChange(e){
        this.setData({
            [`${e.target.dataset.key}`]:e.detail.value
        })
    },
    //true|false切换
    toggle(e){
        const { key } = e.currentTarget.dataset
        this.setData({
            [`${key}`]:!this.data[key]
        })
    },
});