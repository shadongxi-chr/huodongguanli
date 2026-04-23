//多选组件
Component({
    properties: {
        optionList: {
            type: Array,
            value: []
        },
        show: {
            type: Boolean,
            value: false
        },
        value:{
            type:Array,
            optionalTypes: [String],    //接受Array或String类型
            value: '',
        },
    },
    data: {
        checkAll: false,
        selected: [],
        list: [],
    },
    observers: {
        //本地建立副本，确保数据单向流动
        "optionList": function (n) {
            this.setData({
                list: n
            })
        },
        "value":function (n) {
            if(Array.isArray(n)){
                this.setData({
                    selected: n
                })
            }else{
                this.setData({
                    selected: n.split(',')
                })
            }
        },
        "checkAll":function(n){
            if(n){  //全选
                this.data.list.forEach(item=>{
                    item.checked = true
                })
                this.setData({
                    list:this.data.list,
                    selected:this.data.list.map(item=>item.value),
                })
            }else{
                if(this.data.selected.length == this.data.list.length){ //如果已全选，则取消全选
                    this.data.list.forEach(item=>{
                        item.checked = false
                    })
                    this.setData({
                        list:this.data.list,
                        selected:[],
                    })
                }
            }
        },
    },
    methods: {
        toggle(e){
            const { key } = e.currentTarget.dataset
            this.setData({
                [`${key}`]:!this.data[key]
            })
        },
        onConfirm() {
            this.triggerEvent('change',{
                value:this.data.selected
            })
            this.setData({
                show:false
            })
        },
        onCancel() {
            this.setData({
                show: false
            })
        },
        selChange(e) {
            this.setData({
                selected: e.detail.value,
            })
            this.data.list.forEach(item=>{
                item.checked = e.detail.value.includes(item.value)
            })
            this.setData({
                checkAll: this.data.list.length == this.data.selected.length,
                list:this.data.list,
            })
        },
    }
})