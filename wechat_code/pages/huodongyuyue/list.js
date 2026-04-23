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
                '新增':utils.isAuthFront('huodongyuyue', '新增'),
                '删除':utils.isAuthFront('huodongyuyue', '删除'),
                '修改':utils.isAuthFront('huodongyuyue', '修改'),
            },
            back:{
                '新增':utils.isAuth('huodongyuyue', '新增'),
                '删除':utils.isAuth('huodongyuyue', '删除'),
                '修改':utils.isAuth('huodongyuyue', '修改'),
            }
        }
        this.setData({
            auth
        })
    },
    screenReset(){
        let obj={}
        //huodongleixing
        obj["huodongleixing"]=""
        //huodongdidian
        obj["huodongdidian"]=""
        this.setData(obj)
    },
    async search(){
        let searchForm = {
            page: 1,
            limit: 999,
            sfsh: "是",
        }
        if(this.data.huodongmingcheng){
            searchForm['huodongmingcheng'] = '%' + this.data.huodongmingcheng + '%'
        }
        if(this.data.huodongleixing){
            searchForm['huodongleixing'] = '%' + this.data.huodongleixing + '%'
        }
        if(this.data.huodongdidian){
            searchForm['huodongdidian'] = '%' + this.data.huodongdidian + '%'
        }
        let res = {};
        if(this.data.centerType) {
            res = await http.get(`/huodongyuyue/page`,{
                data:searchForm
            })
        } else {
            res = await http.get(`/huodongyuyue/list`,{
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
         sfsh: "是"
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
            resList = await http.get(`/huodongyuyue/page`,{
                data:params
            })
        }else{
             params['sfsh']="是";
             resList= await http.get(`/huodongyuyue/list`,{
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
            url: `/pages/huodongyuyue/update-and-add?centerType=${this.data.centerType?1:''}`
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
                    const res = await deleteData("huodongyuyue",[id])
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
                url: `/pages/huodongyuyue/update-and-add?id=${detail.id}&centerType=${this.data.centerType?1:''}`
            })
        }
    },
    async detailBtn(e) {
        const item = e.currentTarget.dataset.item;
        if(item?.id){
            getApp().globalData.detailId = item.id;
            getApp().globalData.detailList =item
            wx.navigateTo({
                url: `/pages/huodongyuyue/detail?id=${item.id}&centerType=${this.data.centerType?1:''}`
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
