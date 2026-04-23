const http = require("../../api/http.js")
const {
    list,
    deleteData
} = require("../../api/index")
const utils = require("../../utils/index.js")
Page({
    data: {
        addressList: []
    },
    async onShow(options) {
        const userid = getApp().globalData.userInfo.id
        const data = {
            userid
        }
        if(userid){
            const res = await http.get('/address/list',{data:data})
            this.setData({
                addressList: res?.data?.list
            })
        }
    },
    editTap(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({
            url: `/pages/address/detail?id=${id}`
        })
    },
    delTap(e) {
        const id = e.currentTarget.dataset.id;
        wx.showModal({
            title: '提示',
            content: '确认删除？',
            complete: async (res) => {
                if (res.confirm) {
                    const res = await deleteData('address', [id])
                    if (res.code == 0) {
                        this.onLoad()
                    }
                }
            }
        })
    },
    addTap() {
        wx.navigateTo({
            url: '/pages/address/detail',
        })
    },
    selectAddress(e) {
        const item = e.currentTarget.dataset.item
        const pages = getCurrentPages();
        const prePage = pages[pages.length - 2];
        if(!prePage.route.includes('orders-confirm')){
            return
        }else{
            prePage.setData({
                address:item
            })
            wx.navigateBack();
        }
    },
})