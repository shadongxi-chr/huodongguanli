const http = require("../../api/http.js")
const {
    list,
    autoSort,
    autoSort2,
    save,
    swiperData,
    info, detail
} = require("../../api/index.js")
const utils = require('../../utils/index.js')
Page({
    data: {
        value: null,
        baseUrl: wx.getStorageSync('baseUrl') + "/",

        homeshequhuodongList: [],
        isIndex: false,
        forumArr: [],
        swiperList: [],
        frontMenuList: [],
        swiperUrl: "",
    },
        onSwiperTap(e) {
        },
    checkMoreTap(e) {
        const tableName = e.currentTarget.dataset.tablename;
        wx.navigateTo({
            url: `/pages/${tableName}/list`,
            fail:()=>{
                wx.switchTab({
                    url: `/pages/${tableName}/list`,
                })
            }
        })
    },
    async onLoad(options) {
        this.getData()
    },
    async onShow() {
        this.onLoad()
    },
    onSwiperTap(e) {
        const item = e.currentTarget.dataset.item
        this.setData({
            swiperUrl: item.url
        })
    },
    menuTap(e) {
        const item = e.currentTarget.dataset.item;
        const index = e.currentTarget.dataset.index;
        getApp().menuTap(item.child[index].classname)
    },
    cancelShow() {
        this.selectComponent('#bottomFrame').hideFrame();
    },
    async toDetail(e) {
        const item = e.currentTarget.dataset.item;
        const tablename = e.currentTarget.dataset.tablename;
        getApp().globalData.detailId = item.id
        getApp().globalData.detailList = item
        wx.navigateTo({
            url: `/pages/${tablename}/detail?id=${item.id}`
        })
    },
    onShareAppMessage() {
    },
    async getData() {
        let baseUrl = wx.getStorageSync("baseUrl") + "/"
        this.setData({
            baseUrl
        })
        const role = wx.getStorageSync("role");
        const menusRes = await http.get(`/menu/list`,{
            data:{
                page: 1,
                limit: 1,
                sort: 'id'
            }
        })
        if (menusRes.code == 0) {
            const menus = JSON.parse(menusRes.data.list[0].menujson)
            const frontMenuList = []
            menus[0].frontMenu.forEach((item2, key2) => {
                if (item2.child[0]?.buttons?.indexOf("查看") > -1) {
                    frontMenuList.push(item2);
                }
            })
            this.setData({
                frontMenuList
            })
        }
        const swiperRes = await swiperData(1, 5)
        const swiperList = swiperRes?.data?.list.filter(item => (item.value)).map(item => {
            return {
                img: baseUrl + item.value,
                title: item.name,
                id: item.id,
                ...item
            };
        })
        this.setData({
            swiperList
        })

        const shequhuodong = await http.get(`/shequhuodong/list`,{
            data:{
                page: 1,
            }
        })
        const shequhuodongresult = shequhuodong.data?.list?.map(item => {
            item.tupian.indexOf('http') !== -1 ? item.tupian : item.tupian = this.data.baseUrl + item.tupian?.split(",")[0].replace('upload', 'flie')

            item.price = item?.price?.toFixed(2);
            item.vipprice = item?.vipprice?.toFixed(2);
            return item;
        });
        this.setData({
            homeshequhuodongList: shequhuodongresult
        })
    }
})