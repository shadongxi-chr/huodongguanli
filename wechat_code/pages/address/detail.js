const http = require("../../api/http.js")
var amapFile = require("../../miniprogram/amap-wx")
const utils = require("../../utils/index.js")
const {
    add,
    detail,
    update
} = require('../../api/index.js')
Page({
    data: {
        latitude: 0, //纬度
        longitude: 0, //经度
        addressName: "",
        isdefault: false,
        phone: "",
        name: "",
        id: null
    },
    async onLoad(options) {
        if (options.id) {
            let res = await http.get(`/address/detail/${options.id}`)
            this.setData({
                name: res.data.name,
                phone: res.data.phone,
                addressName: res.data.address,
                isdefault:res.data.isdefault == '是' ? true : false,
                id: options.id
            })
        } else {
        }
    },
    switchChange(e) {
        this.setData({
            isdefault: e.detail.value
        })
    },
    async saveTap() {
        if (!this.data.name || !this.data.addressName) {
            wx.showToast({
                title: '请输入完整信息',
                icon: 'none'
            })
            return
        }
        if (!utils.validata("mobile", this.data.phone)) {
            wx.showToast({
                title: '请输入有效手机号码',
                icon: 'none'
            })
            return
        }
        const data = {
            name:this.data.name,
            address: this.data.addressName,
            phone:this.data.phone,
            isdefault:this.data.isdefault ? "是" : "否",
            userid: getApp().globalData.userInfo.id
        }
        let res
        if(this.data.id){
            data.id = this.data.id
            res = await update("address", data)
        }else{
            res = await add("address", data)
        }
        if (res.code == 0) {
            wx.navigateBack()
        }
    },
    getLocation() {
        // 获取位置信息
        wx.getLocation({
            type: '6d82583d03f5544e3d109c2e289f34eb',
            success: (res)=>{
                this.setData({
                    latitude: res.latitude,
                    longitude: res.longitude,
                });
            },
            fail: function (err) {
                console.log('获取位置信息失败', err);
            }
        });
    },
    chooseLocation() {
        wx.chooseLocation({
            success: (res)=>{
                this.setData({
                    addressName: res.name
                })
            },
            fail: function (err) {
                console.log(err);
            }
        })
    },
})