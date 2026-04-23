// component/com-map/com-map.js
Component({
    properties: {
        //腾讯地图涉及坐标数组先纬度后经度
        mapRoute:{
            type:Object,
            value:{
                start:null, 
                end:null,
                waypoints:[]
            }
        },
    },
    data: {
        polyline:null,  //路线
        markers:[], //标记点
    },
    ready(){
        if(this.data.mapRoute.start){
            this.getPolyline()
        }
    },
    methods: {
        getPolyline(){
            let from = this.data.mapRoute.start.join(',')
            let to = this.data.mapRoute.end.join(',')
            let waypoints = this.data.mapRoute.waypoints.map(point=>{
                return point.join(',')
            }).join(';')
            let markers = [{
                id: 0,
                latitude: this.data.mapRoute.start[0],
                longitude: this.data.mapRoute.start[1],
                label: {
                    content:"起点"
                },
            }, {
                id: 1,
                latitude: this.data.mapRoute.end[0],
                longitude: this.data.mapRoute.end[1],
                label: {
                    content:"终点"
                },
            }]
            this.data.mapRoute.waypoints.forEach((point,index)=>{
                markers.push({
                    id: index+2,
                    latitude: point[0],
                    longitude: point[1],
                    label: {
                        content:"途径"
                    },
                })
            })
            this.setData({
                markers:markers,
            })
            wx.request({
                //地图WebserviceAPI驾车路线规划接口 请求路径及参数（具体使用方法请参考开发文档）
                url: `https://apis.map.qq.com/ws/direction/v1/driving/?from=${from}&to=${to}&waypoints=${waypoints}&output=json&callback=cb&key=CP3BZ-BV46Z-GJKXD-7OX5M-OUGVF-MNBS4`,
                method:'GET',
                success:(res)=>{
                    var result = res.data.result
                    var route = result.routes[0]
                    var coors = route.polyline,
                    pl = [];
                    //坐标解压（返回的点串坐标，通过前向差分进行压缩）
                    var kr = 1000000;
                    for (var i = 2; i < coors.length; i++) {
                        coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr;
                    }
                    //将解压后的坐标放入点串数组pl中
                    for (var i = 0; i < coors.length; i += 2) {
                        pl.push({
                            latitude: coors[i],
                            longitude: coors[i + 1]
                        })
                    }
                    //渲染路线数据
                    this.setData({
                        polyline: [{
                            points: pl,
                            color: '#58c16c',
                            width: 6,
                        }]
                    })
                }
            })
        }
    }
})