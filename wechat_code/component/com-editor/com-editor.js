const {
    forumSave
} = require('../../api/index')
Component({
    data: {
        editorCtx:'',   //富文本实例
        formats: {}, // 样式
        userInfo: {},
        parentId: ""
    },
    properties:{
        content:{
            type:String,
            value:''
        },
        placeholder:{
            type:String,
            value:'请输入'
        },
    },
    observers: {
        'content': function (newValue) {
            if(this.data.editorCtx){
                this.data.editorCtx.getContents({
                    success:(res)=>{
                        if(res.html!=this.data.content){
                            this.data.editorCtx.setContents({
                                html: this.data.content
                            })
                        }
                    }
                })
            }
        },
    },
    ready() {
        const parentId = "点击id";
        this.setData({
            parentId
        });
    },
    methods: {
        // 编辑器初始化完成触发
        onEditorReady() {
            this.createSelectorQuery().in(this).select('#editor').context((res)=>{
                this.setData({ editorCtx: res.context });
                this.data.editorCtx.setContents({
                    html: this.data.content
                })
            }).exec()
        },
        // 返回选区已设置的样式
        onStatusChange(e) {
            const formats = e.detail
            this.setData({
                formats
            })
        },
        // 内容发生改变
        onContentChange(e) {
            this.triggerEvent('contentChange',e.detail.html)
        },
        // 清空富文本
        clear() {
            this.data.editorCtx.clear({
                success: function (res) {}
            })
        },
        // 清除样式
        removeFormat() {
            this.data.editorCtx.removeFormat()
        },
        insertImg() {
            wx.chooseMedia({
                count: 1,
                sizeType: ['compressed'],
                success: (res) => {
                    let baseUrl = wx.getStorageSync('baseUrl')
                    wx.uploadFile({
                        url: `${baseUrl}/file/upload`,
                        filePath: res.tempFiles[0].tempFilePath,
                        name: 'file',
                        header: {
                            'Token': wx.getStorageSync('token')
                        },
                        success: (uploadFileRes) => {
                            let result = JSON.parse(uploadFileRes.data);
                            // result.file是上传成功为网络图片的名称
                            if (result.code == 0) {
                                this.data.editorCtx.insertImage({
                                    src: baseUrl + '/' + 'file/' + result.file,
                                    width: '100rpx',
                                    height: '100rpx',
                                    extClass: "charutupian"
                                })
                            } else {
                                wx.showToast({
                                    title: result.msg,
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        },
                        fail:(e)=>{
                            console.log(e);
                        }
                    })
                }
            })
        },
        // 工具栏点击事件
        toolbarTap(e) {
            let {
                name,
                value
            } = e.target.dataset
            if (!name) return
            //设置样式
            this.data.editorCtx.format(name, value)
        },
    }
})