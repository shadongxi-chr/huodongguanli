<template>
	<div class="home_view">



<div class="row3">
  


</div>
		<div class="chartList">
		</div>





	</div>
</template>

<script setup>
	import {
		inject,
		nextTick,
		ref,
		getCurrentInstance,
		computed,
		onMounted,
	} from 'vue';
	import {
		useStore
	} from 'vuex';
	const moment = window.moment
	const store = useStore()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context.$project.projectName
	const user = computed(()=>store.getters['user/session'])
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
</script>
<style lang="scss" scoped>
	// 首页盒子
	.home_view {
        background-image: url("http://clfile.zggen.cn/20250728/efa8c4527e0d4b5fa31b9fa123463b16.webp")!important;
	}

	.showIcons {
		transition: transform 0.3s;
		margin-right: 10px;
	}

	.showIcons1 {
		transform: rotate(-180deg);
	}
</style>
<style>
.condition-box {
	display: flex;
	gap: 10px;
	justify-content: center;
}

.condition-box>* {
	max-width: 300px;
}
.home_view{
       min-height:85vh; /* 改为相对单位 */
    max-height: 85vh; /* 添加最大高度限制 */
    overflow-y: auto; /* 关键修复：添加垂直滚动 */
    border-radius: 6px;
      scrollbar-width: none; /* Firefox 隐藏滚动条 */
  -ms-overflow-style: none; /* IE/Edge 隐藏滚动条 */
}

/* 针对 Chrome/Safari 等 Webkit 浏览器隐藏滚动条 */
.home_view::-webkit-scrollbar {
  display: none; /* 隐藏滚动条 */
}
/* 轮播图 */
.home_view .el-carousel{
    width: 100%;
    display: block;
    margin: 0 0 30px !important;
}
.home_view .el-carousel .el-carousel__container{
    height: 260px !important;
    
}
.home_view .el-carousel .el-carousel__container .el-carousel__item{
    border-radius: 10px; 
}
.home_view .el-carousel .el-carousel__container .el-carousel__item img{
    border-radius: 10px;
}

.home_view .projectTitle{
    font-size: 24px;
    color: #333;
    margin-bottom: 30px;
    text-align: center;
}

.home_view .countList {
    width: calc(100% + 20px);
    margin: 0 0 0 -10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}
.home_view .count-item {
    min-width: calc(16.66% - 20px);
    margin: 0 10px 22px;
    position: relative;
    border-radius: 20px;
    border:none;
    box-shadow:none;
    box-shadow: 0 2px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border-width: 0px 0px 0px 4px;
    border-style: solid;
    border-color: #c12a3130;
}
.home_view .count-item:nth-child(4n+1) {
   background: #FAF7ED;
}
.home_view .count-item:nth-child(4n+2) {
   background: #EBFBF6;
}
.home_view .count-item:nth-child(4n+3) {
    background: #EAECEB;
}
.home_view .count-item:nth-child(4n+4) {
  background: #FFE5CE;
}
.home_view .count-item:nth-child(4n+5) {
  background: #FAE9BB;
}
.home_view .count-item:nth-child(4n+6) {
  background: #FFF3D2;
}



.home_view .el-card__header {
    display: none;
}

.home_view .count_title {
    color: #000000;
}



.home_view .count-item:before {
    content:'';
    width: 48px;
    height: 48px;
    background-size:100% 100%;
    position: absolute;
    top: 30px;
    right: 20px;
    background-image: url(http://clfile.zggen.cn/20250911/74942744efb94327b6badf5f2fd3bdf6.png);
}
.home_view .count-item:nth-child(6n+1):before{
    background-image: url(http://clfile.zggen.cn/20250911/74942744efb94327b6badf5f2fd3bdf6.png);
}
.home_view .count-item:nth-child(6n+2):before{
    background-image: url(http://clfile.zggen.cn/20250911/7ee7a80c60d14e66b1359eca167eb68f.png);
}
.home_view .count-item:nth-child(6n+3):before{
    background-image: url(http://clfile.zggen.cn/20250911/f6005b5e953b445a9f8c18ce34e9882a.png);
}
.home_view .count-item:nth-child(6n+4):before{
    background-image: url(http://clfile.zggen.cn/20250911/88384365396c4d179ce7ee82f0c4654c.png);
}
.home_view .count-item:nth-child(6n+5):before{
    background-image: url(http://clfile.zggen.cn/20250911/1a1fe5864e1a4f8f8155a25f69be6d81.png);
}
.home_view .count-item:nth-child(6n+6):before{
    background-image: url(http://clfile.zggen.cn/20250911/625b0370270545f7acb5298a352bfb44.png);
}

.home_view {
    padding: 30px;
    background: #fef7db;
}

.home_view .chartList {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 30px;
}


.home_view .chartList .chart-item .chart-title{
     font-size: 18px;
     color: #333;
     font-weight:500;
     margin-bottom: 10px;
}

.home_view .row3 {
    display: flex;
    margin-top: 30px;
    gap: 30px;
}
.home_view .el-carousel img {
    object-fit: cover;
}

.home_view .el-carousel {
    margin-bottom: 20px;
}

/* 新闻详情 */
.home_view .home_newsDialog .newImg{
    text-align: center;
    margin-bottom: 5px;
}
.home_view .home_newsDialog .newImg img{
    width: auto !important;
    height: auto !important;
    max-width: 100%;
    max-height: 360px !important;
}
.home_view .home_newsDialog .newContent{
    line-height: 1.5;
}

/* nb19 */
/* 轮播图 */
.home_view .el-carousel.el-carousel--horizontal.el-carousel--card {
    display:none;
}

/* 总数 */
.home_view .count-item {
    min-width: calc(16.66% - 20px);
    height:160px;
    margin: 0 10px 22px;
    position: relative;
    border-radius: 30px;
    box-shadow: none;
    border-style: solid;
    background: #FAF7ED;
border-radius: 10px 10px 10px 10px;
border: 1px solid #685722;
}

/* 统计图 */
.home_view .chartList .chart-item .chart-title{
font-weight: 600;
font-size: 30px;
position:relative;
 padding-left:5%;
}
/* nbv23 */
.home_view .chartList .chart-item .chart-title{
    padding:0px;
    text-align:center;
    color: #685722;
    z-index:1;
}
.home_view .chartList .chart-item .chart-title:before{
   content: "";
    position: absolute;
    top:0;
    left:50%;
    transform: translateX(-50%);
    width:80%;
    height:60px;
     background:url('http://clfile.zggen.cn/20250911/61562fdf62784fd39cc9fde4d5ccd1cc.png')no-repeat center;
    padding:0;
    background-size:contain;
    z-index:-1;
}
.home_view .chartList .chart-item {
    flex: 1;
    min-width: 40%;
    background: #FAF7ED;
    border-radius: 16px;
    border:  1px solid #685722 !important;
    box-shadow:none!important;
}
/* nbv23 */
.home_view .count_num {
    font-size: 40px;
    font-weight: 700;
    line-height: 60px;
    margin-top:20px;
}

/* 后台首页新闻详情图片*/
.home_newsDialog .newImg{
    width: 100%;
    text-align: center;
    margin: 0 0 5px;
}
.home_newsDialog .newImg img{
    width: auto !important;
    height: auto !important;
    object-fit: contain !important;
    max-height: 400px !important;
    max-width: 100%;
}

.home-calendar .header{
    width: 100%;
    height: auto;
    background: none;
    padding: 10px 20px 10px 10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    border-radius: 6px;
    border-width: 0px 0px 0px;
    border-style: solid;
    border-color: rgba(126, 96, 16, 0.1);
}
.home-calendar .header .btn{
  cursor: pointer;
  border: 0px solid rgb(153, 153, 153);
  padding: 0px 0px 0px 12px;
  align-items: center;
  color: rgb(102, 102, 102);
  font-weight: 600;
  border-radius: 4px;
  display: flex;
  width: auto;
  font-size: inherit;
  justify-content: space-between;
}
.home-calendar .header .title{
  padding: 0px 10px;
  font-size: 24px;
  align-items: center;
  justify-content: center;
  display: flex;
  color: rgb(51, 51, 51);
  flex:1;
}
.home-calendar table{
  width: 100%;
  padding: 0px 0px 0px;
  height: auto;
  background:none;
}
.home-calendar tbody,.home-calendar thead{
  width: 100%;
}
.home-calendar tr{
  width: 100%;
  align-items: center;
  justify-content: center;
  display: flex;
}
.home-calendar th{
  align-items: center;
  flex: 1;
  display: flex;
  line-height: 50px;
  justify-content: center;
}
.home-calendar td{
  cursor: pointer;
  padding:20px 12px 20px;
  flex: 1;
  display: flex;
  justify-content: center;
  text-align: center;
}

.home-calendar .header .btn.lastYear,.home-calendar .header .btn.nextYear {
    display: none;
}

.home-calendar .btn.lastMonth {
    margin-left: auto;
}

.home-calendar:before {
    content: '日历';
    font-size: 16px;
    color: #333;
    line-height: 40px;
    font-weight: 600;
    display: block;
    padding: 0 20px;
}

.home-calendar .header .btn .text {
    display: none;
}

.home-calendar .lastMonth .iconfont {
    transform: rotate(180deg);
}

.home-calendar .iconfont {
    font-size: 16px;
    background: none;
    border-radius: 50%;
}
/*节日*/
.home-calendar td.festival{
  padding: 10px 5px;
  background: var(--theme50);
  border-radius:6px;
}
.home-calendar td.festival .text .old{
    white-space: nowrap;
}
/*今天*/
.home-calendar table td.today{
    padding: 10px 5px;
    background:var(--theme);
    color: #fff;
    border-radius: 6px;
}

/* nb19 */
.home-calendar:before{
    margin-left:80px;
    font-weight: 600;
font-size: 30px;
color: #000000;
}
/* 日历年份 */
.home-calendar .header{
    display:none;
}
.home-calendar table td.today .text {
      background: #87C3FF;
    border: none;
    box-shadow: none;
    border-radius: 50%;
    color:#fff;
    padding:0px 10px;
}
.home-calendar table td.today {
    background:none!important;
    
}


.home-calendar .text{
    padding:0px 10px;
}
/* nb23 */

.home-calendar table thead tr th {
   background: #FDF5DD;
border-radius: 10px 10px 10px 10px;
border: 1px solid #685722;
    margin:5px;
padding:0px 13px;
}

.home-calendar tbody tr td {
background: #FDF5DD;
border-radius: 10px 10px 10px 10px;
border: 1px solid #685722;
    margin:5px;
padding:10px!important;
color:#685722;
}
.home-calendar td.festival{
background: #FDF5DD;
border-radius: 10px 10px 10px 10px;
border: 1px solid #685722;
    margin:5px;
padding:10px!important;
}
.home-calendar table td.today .text{
    background:none;
    color:#685722;
}
.home-calendar table td.today{
background: #FDF5DD!important;
border-radius: 10px 10px 10px 10px;
border: 1px solid #685722;
    margin:5px;
padding:10px!important;
}
.home-calendar .header{
    display:block;
    margin-top:15px;
      display: flex;               /* 启用弹性布局 */
  justify-content: space-between; /* 让元素在一行内排列并分布 */
  align-items: center;         /* 垂直居中对齐 */
  width: 100%;                 /* 设置容器宽度 */
  white-space: nowrap;         /* 防止换行 */
    padding:0px 20px;
}

.icon-gengduo2:before{
    border:1px solid #685722;
    border-radius:50%;
    padding:5px;
}
.home-calendar .header .title{
font-weight: 600;
font-size: 36px;
color: #000000;
}
.home-calendar{
  
    margin: 0px auto 0px;
    width: calc(50% - 10px);
    min-width: 480px;
    height: auto;
    border-radius: 16px;
    padding:10px 10px;
    box-shadow:none; 
    flex:1.1;
    background: #FAF7ED;
border-radius: 20px 20px 20px 20px;
border: 1px solid #685722;
}
.home_view .home-calendar:before {
    content: '日历';
    font-family: Roboto, Roboto;
    font-weight: 700;
    font-size: 36px;
    text-align: center;
    font-style: normal;
    text-transform: none;
    color:#685722;
    width:80%;
    height:60px;
     background:url('http://clfile.zggen.cn/20250911/61562fdf62784fd39cc9fde4d5ccd1cc.png')no-repeat center;
    padding:0;
    background-size:contain;
}
</style>