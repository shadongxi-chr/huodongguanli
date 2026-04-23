const moment = require("moment")
const {deleteData, update, add, page, list, detail, save, session, mlist, info, lists, query} = require("../../api/index.js")
const http = require("../../api/http.js")
const utils = require("../../utils/index.js")
Page({
    data: {
        title: '',
        user: {},
        centerType:false,
        auth:{  //权限
            front:{},
            back:{}
        },
        baseUrl: wx.getStorageSync('baseUrl') + '/',
        detailList: {},
        pictureList: "",
        goodname: "",
        shhf: '',
        sfshIndex: 0,
        sfshOptions: ['通过', '不通过', '待审核'],
    },
    async onLoad(options) {
        this.setData({
            'detailList.id':options.id,
            centerType:!!options.centerType
        })
        this.getAuth()
        const user = wx.getStorageSync("userSession");
        this.setData({
            user,
        })
    },
    async onShow() {
        await this.getDetail()
    },
    getAuth(){
        let auth = {
            front:{
                '审核': utils.isAuthFront("huodongyuyue", "审核"),
                '预约成功':utils.isAuthFront('huodongyuyue', '预约成功'),
            },
            back:{
                '审核': utils.isAuth("huodongyuyue", "审核"),
                '预约成功':utils.isAuth('huodongyuyue', '预约成功'),
            }
        }
        this.setData({
            auth
        })
    },
    async getDetail() {
        const id = this.data.detailList.id
        if (id) {
            const {data} = await http.get(`/huodongyuyue/detail/${id}`)
            data.shhf == null ? data.shhf = "" : ''
            let objClo = {}
            objClo['pictureList'] = data.tupian ?.split(',').map(item=>{
                return  item.indexOf('http') !== -1?item: item = item?.split(",")[0].replace('upload','flie');
            });
            if(data.huodongliucheng){
                data.huodongliucheng = utils.addImgWidthStyle(data.huodongliucheng, '100%')
            }
            objClo['shhf'] = data.shhf;
            objClo['detailList'] = data;
            this.setData(objClo)
            if (!wx.getStorageSync('token')) {
                return
            }
        }
        this.setData({
            title: this.data.detailList.huodongmingcheng,
        });
    },
    //true|false切换
    toggle(e){
        const { key } = e.currentTarget.dataset
        this.setData({
            [`${key}`]:!this.data[key]
        })
    },
    //立即预订
    orderTap() {
        if (this.data.activeSeat.length <= 0) {
            wx.showToast({
                title: '请选择需要预订的位置',
                icon: 'none'
            })
            return
        }
        const activeSeat = this.data.activeSeat.join(',') + ',' + this.data.detailList.selected
        let data = {
            orderid: this.createOrderId(),
            tablename: 'huodongyuyue',
            userid: getApp().globalData.userInfo.id,
            goodid: this.data.detailList.id,
            goodname: this.data.detailList.huodongmingcheng,
            buynumber: this.data.activeSeat.length,
            total: 0,
            discounttotal: 0,
            address: this.data.activeSeat,
            status: '已支付',
            discountprice: this.data.detailList.vipprice,
             picture: this.data.pictureList[0],
        }
        if (this.data.detailList?.price) {
            data['status'] = '未支付'
            data['price'] = this.data.detailList.price;
            data['total'] =wx.getStorageSync('vip') == '是'? 0 :
            parseFloat(this.data.detailList.price * this.data.activeSeat.length).toFixed(2)
            getApp().globalData.total = data.total;
            wx.showModal({
                title: '提示',
                content: '是否预订选中座位',
                complete: async (res) => {
                    if (res.confirm) {
                        wx.setStorageSync('orderGoods', [data])
                        wx.navigateTo({
                            url: "/pages/shop-order/orders-confirm?type=1&seat=1"
                        })
                    }
                }
            })
        }
    },
    chapterClick(e) {
        let item = e.currentTarget.dataset.item;
        let user = this.data.user;
        if (!getApp().globalData.userInfo.id) {
            wx.showToast({
                title: '请先登录',
                icon: "none"
            })
            setTimeout(() => {
                wx.navigateTo({
                    url: `/pages/login/login`,
                })
            }, 1500)
            return
        }
        if(!item && this.data.freeChapterList.length){
            item = this.data.freeChapterList[0]
        }else{
            wx.showToast({
                title: '暂无免费章节',
                icon: "none"
            })
        }
        wx.navigateTo({
            url: `/pages/manhuaxinxi/chapter?id=${item.id}&refid=` + item.refid
        })
    },
    authTap() {
        if (!wx.getStorageSync('token')) {
            wx.showToast({
                title: '请先登陆',
                icon: 'none'
            })
            return
        }
    },
    onUnload: function () {
        getApp().globalData.detailList = {}
    },
    async listUpdate(name) {
        const predetailList = this.data.predetailList
        const detailList = this.data.detailList
        predetailList.shangpintupian = this.data.pictureList[0]
        if (name == "thumbsupNumber") {
            // 点赞
            predetailList.thumbsupNumber = predetailList.thumbsupNumber + 1
            detailList.thumbsupNumber = detailList.thumbsupNumber + 1
        }
        if (name == "cancelthumb") {
            // 取消点赞
            predetailList.thumbsupNumber = predetailList.thumbsupNumber - 1
            detailList.thumbsupNumber = detailList.thumbsupNumber - 1
        }
        if (name == "crazilyNumber") {
            predetailList.crazilyNumber = predetailList.crazilyNumber + 1
            detailList.crazilyNumber = detailList.crazilyNumber + 1
        }
        if (name == "cancelCrazily") {
            predetailList.crazilyNumber = predetailList?.crazilyNumber - 1
            detailList.crazilyNumber = detailList.crazilyNumber - 1
        }
        if (name == 'cancelislike') {
            predetailList.storeupNumber = predetailList.storeupNumber - 1
            detailList.storeupNumber = detailList.storeupNumber - 1
        }
        if (name == "islike") {
            predetailList.storeupNumber = predetailList.storeupNumber + 1
            detailList.storeupNumber = detailList.storeupNumber + 1
        }
        this.setData({
            detailList
        })
        const resUpdate = await update('huodongyuyue', predetailList)
        if (resUpdate.code == 0) {
            this.setData({
                predetailList,
                "detailList.crazilyNumber": predetailList.crazilyNumber
            })
        }
    },
    previewImgTap(e) {
        var currentUrl = e.currentTarget.dataset.currenturl
        const list = this.data.pictureList.map(v => {
            return  v
        })
        wx.previewImage({
            urls: list, // 需要预览的图片链接列表
            current: currentUrl // 设置当前预览的图片
        });
    },
    onPayTap() {
        if (!wx.getStorageSync('token')) {
            wx.showToast({
                title: '请先登录',
                icon: "none"
            })
            setTimeout(() => {
                wx.navigateTo({
                    url: `/pages/login/login`
                })
            }, 1000)
            return
        }
        if (this.data.detailList.sfsh != '是') {
            wx.showToast({
                title: '请审核通过后再操作',
                icon: "none"
            })
            return
        }
        const baseUrl = wx.getStorageSync('baseUrl')
        let data = this.data.detailList
        data["tupian"] = data.tupian
        data['buynumber'] = 1
        wx.setStorageSync('payObject', data);
        wx.setStorageSync('paytable', 'huodongyuyue');
        wx.navigateTo({
            url: "/pages/pay-confirm/pay-confirm?funName=paySave"
        })
    },
    async paySave(payForm){
        payForm.ispay = "已支付";
        http.post(`/huodongyuyue/update`,payForm).then(res=>{
            if(res.code==0){
                wx.showToast({
                    title: '支付成功',
                    icon: 'none'
                })
                setTimeout(()=>{
                    wx.navigateBack()
                },1000)
            }
        })
    },
    onSHTap() {
        this.selectComponent('#bottomFrame').showFrame();
    },
    canlreply() {
        this.selectComponent('#bottomFrame').hideFrame();
    },
    async reply() {
        const detailList = this.data.detailList
        detailList['shhf'] = this.data.shhf
        const res = await update("huodongyuyue", detailList)
        if (res.code == 0) {
            setTimeout(function () {
                wx.showToast({
                    title: '回复成功',
                    icon: "none"
                })
            }, 1000)
            this.getDetail()
        }
        this.selectComponent('#bottomFrame').hideFrame();
    },
    sfshChange(e) {
        var sfsh = '';
        this.data.sfshOptions[e.detail.value] == '通过' ? sfsh = '是' : (this.data.sfshOptions[e.detail.value] == '不通过' ? sfsh = '否' : this.data.sfshOptions[e.detail.value] == '待审核' ? sfsh = '待审核' : '')
        this.setData({
            sfshIndex: e.detail.value,
            'detailList.sfsh': sfsh
        })
    },
    async yiyuyuehuodongOnAcross(e){
        let statusColumnName = e.currentTarget.dataset.status_column_name
        let tips = e.currentTarget.dataset.tips
        let statusColumnValue = e.currentTarget.dataset.status_column_value
        if (!wx.getStorageSync('token')) {
            wx.showToast({
                title: '请登录后再操作',
                icon: "none"
            })
            return
        }
        if (e.currentTarget.dataset.cross_opt_audit == '是' && this.data.detailList?.sfsh != '是') {
            wx.showToast({
                title: '请审核通过后再操作',
                icon: "none"
            })
            return
        }
        wx.setStorageSync('crossObj',this.data.detailList)
        wx.setStorageSync('crossTable','huodongyuyue')
        wx.setStorageSync('statusColumnName',statusColumnName)
        wx.setStorageSync('crossTips',tips)
        wx.setStorageSync('statusColumnValue',statusColumnValue)
		if(statusColumnName!=''&&!statusColumnName.startsWith("[")) {
			var obj = this.data.detailList
			for (var o in obj){
				if(o==statusColumnName && obj[o]==statusColumnValue){
                    wx.showToast({
                        title: tips,
                        icon: "none"
                    })
					return;
				}
			}
		}
        wx.navigateTo({url:`/pages/yiyuyuehuodong/update-and-add?cross=true`})
	},
    // 下载
    download(e) {
        let url = e.currentTarget.dataset.src
        url = wx.getStorageSync('baseUrl') + '/' + url;
        wx.downloadFile({
            url: url,
            success: (res) => {
                if (res.statusCode === 200) {
                    wx.showToast({
                        title: '下载成功',
                        icon: "none"
                    })
                    const filePath = res.tempFilePath
                    wx.openDocument({   //仅支持文档ppt等办公文件格式
                        filePath: filePath,
                        showMenu: true,
                        complete:(e)=>{
                            console.log(e);
                        }
                    })
                }
            }
        });
    },
})