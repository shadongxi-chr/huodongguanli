const http = require("../../api/http.js")
const {
    deleteData,
    page,
    list,
    newsData,
    option,
} = require("../../api/index.js")
const utils = require("../../utils/index.js")
const moment = require("moment")
Page({
    /**
    * 页面的初始数据
    */
    data: {
        auth:{  //权限
            front:{},   //公共列表权限
            back:{}     //私有列表权限
        },
        pageNum: 1,
        pageSize: 10,
        flag: true, // 防抖开关 防止用户不停的下拉
        popopShow:false,

        huodongleixingOptions:[],
        huodongzhuangtaiOptions:[],
        goodsListData: [],
        addAuth:"",
        delAuth: "",
        editAuth:"" ,
        baseUrl: wx.getStorageSync('baseUrl') + "/",
        centerType:false,   //是否个人中心进来（私有列表）
    },

    /**
    * 生命周期函数--监听页面加载
    */
    async onLoad(options) {
        this.setData({
            centerType:!!options.centerType
        })
        if(getApp().globalData.name!=null){
            getApp().globalData.name=null
        }
         let obj = {};
        //huodongleixing筛选
        let resInfohuodongleixing = await option('huodongleixing/huodongleixing')
        obj["huodongleixingOptions"]= resInfohuodongleixing.data
        this.setData({
                huodongzhuangtaiOptions : '报名中,正在进行,活动结束'.split(',')
        })
        this.setData({
            ...obj
        })
        this.getAuth()
    },
    onShow() {
        if (getApp().globalData.name == null) {
            this.setData({
                name: null
            })
        }
        if(getApp().globalData.name){
            this.setData({
                name: getApp().globalData.name
            })
            getApp().globalData.name=null
        }
        this.setData({pageNum:1,goodsListData:[]})
        this.getData()
    },
    onHide() {
       this.setData({
          showTable:false
        })
    },
    getAuth(){
        let auth = {
            front:{
                '新增':utils.isAuthFront('shequhuodong', '新增'),
                '删除':utils.isAuthFront('shequhuodong', '删除'),
                '修改':utils.isAuthFront('shequhuodong', '修改'),
            },
            back:{
                '新增':utils.isAuth('shequhuodong', '新增'),
                '删除':utils.isAuth('shequhuodong', '删除'),
                '修改':utils.isAuth('shequhuodong', '修改'),
            }
        }
        this.setData({
            auth
        })
    },
    huodongleixingChange(e){
        this.setData({
            huodongleixing: e.currentTarget.dataset.item
        })
    },
    huodongzhuangtaiChange(e){
        this.setData({
            huodongzhuangtai: e.currentTarget.dataset.item
        })
    },
    screenReset(){
        let obj={}
        //huodongleixing
        obj["huodongleixing"]=""
        //huodongdidian
        obj["huodongdidian"]=""
        //huodongzhuangtai
        obj["huodongzhuangtai"]=""
        this.setData(obj)
    },
    async search(){
        let searchForm = {
            page: 1,
            limit: 999,
        }
        if(this.data.huodongmingcheng){
            searchForm['huodongmingcheng'] = '%' + this.data.huodongmingcheng + '%'
        }
        if(this.data.huodongleixing){
            searchForm['huodongleixing'] ='%' +  this.data.huodongleixing + '%'
        }
        if(this.data.huodongdidian){
            searchForm['huodongdidian'] = '%' + this.data.huodongdidian + '%'
        }
        if(this.data.huodongzhuangtai){
            searchForm['huodongzhuangtai'] ='%' +  this.data.huodongzhuangtai + '%'
        }
        let res = {};
        if(this.data.centerType) {
            res = await http.get(`/shequhuodong/page`,{
                data:searchForm
            })
        } else {
            res = await http.get(`/shequhuodong/list`,{
                data:searchForm
            })
        }


        let goodsListData
        // 如果是第一页数据置空
        if (this.data.pageNum == 1) {
            goodsListData = []
        };
        if(res.code==0){
            goodsListData=res.data.list.map(item=>{
                item.tupian.indexOf('http') !== -1?item.tupian: item.tupian = this.data.baseUrl+item.tupian?.split(",")[0].replace('upload','flie')
                return item
            })
            this.setData({
                goodsListData: goodsListData,
                popopShow:false
            })
        }
    },
    async categoryClick(e) {
        let params={
        }
        this.setData({pageNum:1,goodsListData:[]})
        this.getData()
    },
    onReachBottom() {
         if (this.data.flag ) {
             this.setData({
                 flag: false
             })
             this.getData();
         }
     },
    async getData() {
        const params={
            page: this.data.pageNum,
            limit: this.data.pageSize,
        }
        let resList
        params['page']=this.data.pageNum;
        params['limit']=this.data.pageSize;
        if(this.data.centerType){
            resList = await http.get(`/shequhuodong/page`,{
                data:params
            })
        }else{
             resList= await http.get(`/shequhuodong/list`,{
                data:params
            })
        }
        if(resList.code==0){
            let mylist = this.data.goodsListData;
                //先处理成你想要的数据 下面再去赋值
            let resData =  resList.data.list.map(item => {
                item.tupian?.indexOf('http') !== -1?item.tupian: item.tupian = this.data.baseUrl+item.tupian?.split(",")[0].replace('upload','flie');
                return item;
            });
            if (this.data.pageNum == 1) {
                mylist = []
            }

            // 新旧数据合并到一起
            let resultdata
            if(resList.data.list.length>0){
                resultdata = this.data.goodsListData.concat(resData)
            }
            if (this.data.pageNum<resList.data.totalPage ){
                this.setData({
                    pageNum:params.page+ 1,
                    flag:true
                })
            } else {
                this.setData({
                    flag:false
                })
            }
            this.setData({
                goodsListData:  resultdata ,
            })
        }
        // 商品名称
        if (getApp().globalData.name != null) {
            this.setData({
                goodsListData:  getApp().globalData.goodsList ,
            })
            getApp().globalData.name = null
        }
    },
    addTap() {
        getApp().globalData.detailId=null
        wx.navigateTo({
            url: `/pages/shequhuodong/update-and-add?centerType=${this.data.centerType?1:''}`
        })
    },
    deleteBtn(e) {
        const detail = e.currentTarget.dataset.item;
        wx.showModal({
            title: '提示',
            content: '确认删除？',
            complete: async (res) => {
                if (res.cancel) {}
                if (res.confirm) {
                    const id = e.currentTarget.dataset.id;
                    const res = await deleteData("shequhuodong",[id])
                    if (res.code == 0) {
                        this.onShow()
                    }
                }
            }
        })
    },
    editBtn(e) {
        const detail = e.currentTarget.dataset.item;
        if(detail?.id){
            getApp().globalData.detailList =detail;
            getApp().globalData.detailId=detail.id;
            wx.navigateTo({
                url: `/pages/shequhuodong/update-and-add?id=${detail.id}&centerType=${this.data.centerType?1:''}`
            })
        }
    },
    async detailBtn(e) {
        const item = e.currentTarget.dataset.item;
        if(item?.id){
            getApp().globalData.detailId = item.id;
            getApp().globalData.detailList =item
            wx.navigateTo({
                url: `/pages/shequhuodong/detail?id=${item.id}&centerType=${this.data.centerType?1:''}`
            })
        }
    },
    //true|false切换
    toggle(e){
        const { key } = e.target.dataset
        this.setData({
            [`${key}`]:!this.data[key]
        })
    },
})
