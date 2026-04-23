<template>
	<div class="menu_wrapper" :class="{'menu_wrapper_collapse':collapse}">
		<el-scrollbar wrap-class="scrollbar-wrapper" class="menu_scrollbar">
			<el-menu :default-openeds="[]" :unique-opened="true" :default-active="menuIndex" class="menu_view"
				:collapse="collapse">
				<el-menu-item class="first-item" index="/" @click="menuHandler('')">
					<i class="iconfont icon-zhuye2" v-if="collapse?false:true"></i>
					<template #title>
						<span>首页</span>
					</template>
				</el-menu-item>
                <template v-for=" (item,index) in menuList.backMenu">
                    <el-sub-menu v-if="item.child.length>1"  class="first-item" :index="item.menu">
                        <template #title>
                            <i class="iconfont" :class="item.fontClass" v-if="collapse?false:true"></i>
                            <span>{{ item.menu }}</span>
                        </template>
                        <el-menu-item class="second-item" v-for=" (child,sort) in item.child" :key="sort"
                            :index="getPath(child.classname||child.tableName,child.menuJump)"
                            @click="menuHandler(child.classname||child.tableName,child.menuJump)">{{ child.menu }}
                        </el-menu-item>
                    </el-sub-menu>
                    <el-menu-item v-else class="first-item"
                                  :index="getPath(item.child[0].classname||item.child[0].tableName,item.child[0].menuJump)"
                                  @click="menuHandler(item.child[0].classname||item.child[0].tableName,item.child[0].menuJump)">
                        <i class="iconfont" :class="item.fontClass" v-if="collapse?false:true"></i>
                        <template #title>
                            <span>{{ item.child[0].menu }}</span>
                        </template>
                    </el-menu-item>
                </template>
			</el-menu>
		</el-scrollbar>
	</div>
</template>

<script setup>
	import menu from '@/utils/menu'
	import {
		ref,
		toRefs,
		getCurrentInstance,
		nextTick,
        watch
	} from 'vue';
	import { useStore } from 'vuex'
	const store = useStore()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//props
	const props = defineProps({
		collapse: Boolean
	})
	const {
		collapse
	} = toRefs(props)
	//data
	const menuList = ref([])
	const role = ref('')
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
	const init = () => {
		const menus = menu.list()
		if (menus) {
			menuList.value = menus
		}
		role.value = context?.$toolUtil.storageGet('role')

		for (let i = 0; i < menuList.value.length; i++) {
			if (menuList.value[i].roleName == role.value) {
				menuList.value = menuList.value[i];
				break;
			}
		}
	}
    // 默认菜单index
    const menuIndex = ref('')
    watch(() => context.$router.currentRoute.value,(value, oldValue) => {
        menuIndex.value = decodeURIComponent(value.fullPath)
    },{
        immediate:true
    })
	const getPath = (name,menuJump) => {
        if(name == 'center'){
            return `/${role.value}Center`
        }else if(name == 'storeup'){
            return `/storeup?type=${menuJump}`
        }else if(name == 'exampaper' && menuJump == '12'){
            return '/exampaperlist'
        }else if(name == 'examrecord' && menuJump == '22'){
            return '/examfailrecord'
        }else{
            return `/${name}${menuJump?'?menuJump='+menuJump:''}`
        }
	}
    const menuHandler = (name,menuJump) => {
        let url = getPath(name,menuJump)
        context.$router.push(url)
    }
	init()
</script>

<style>
  .main-container {
    margin-left: 210px;
    background: #FDF5DC;
    margin-top: 0px;
    padding: 1px;
    min-height: calc(100vh - 0px);
    padding: 0px!important;
     
}
.menu_wrapper{
  background: #FCEABA;
border-radius: 0px 0px 0px 0px;
    width: 210px;
    position: fixed;
 
    left: 0;
    height: calc(100vh - 0px);
    padding: 20px 0;
 border-right: 2px solid #685722;
}
.menu_wrapper .menu_view {
    background-color: var(--el-menu-bg-color);
    border-right:none;
    box-sizing: border-box;
    list-style: none;
    margin: 0;
    padding-left: 0;
    position: relative;
}

/** 首页 **/
.menu_wrapper .el-menu-item {
    align-items: center;
    border-bottom: 0px solid transparent;
    color: #685722;
    font-size: 16px;
  
}
.menu_wrapper .el-menu-item:hover{
    background:none !important; 
    color: #fff !important; 
   
}
.menu_wrapper .el-menu-item.is-active{
    background: none !important; 
    color: #fff !important; 
    font-size: 16px !important; 
    border-bottom: none;

}
.menu_wrapper .el-menu-item .iconfont{
    margin-right: 10px;
}
/** 其他 **/
.menu_wrapper .menu_view .first-item{
    position: relative;
}
.menu_wrapper .menu_view .first-item .el-sub-menu__title{
    color: #685722;
    font-size: 16px;
  
}
.menu_wrapper .menu_view .first-item .el-sub-menu__title:hover{
    background: none; 
    color: #fff;
  
}
.menu_wrapper .el-sub-menu.is-active .el-sub-menu__title{
    background: none; 
    border-bottom: none;
    font-size:16px;

}
.menu_wrapper .el-menu-item.is-active,.menu_wrapper .el-sub-menu.is-active .el-sub-menu__title {
    background: none;  
    color: #fff!important;
    font-size: 16px;
}
.menu_wrapper .el-menu-item:not(.is-disabled):focus,.menu_wrapper  .el-menu-item:not(.is-disabled):hover {
    background:none;
}
.menu_wrapper .menu_view .first-item .el-sub-menu__title .iconfont{
    margin-right: 10px;
}
.menu_wrapper {
    --el-menu-bg-color: none;
    --el-menu-active-color: var(--theme-dark);
}
.menu_wrapper .el-menu-item .el-sub-menu__icon-more{
    color: #fff;
}

/** 二级盒子 **/
.menu_wrapper .el-menu--popup {
    border: none;
    border-radius: var(--el-border-radius-small);
    box-shadow: var(--el-box-shadow-light);
    min-width: auto;
    padding: 0px 0;
    z-index: 100; 
}
.menu_wrapper li.el-menu-item.second-item {
    padding-left:46px !important;
    border-left:none;
}
.menu_wrapper li.el-menu-item.second-item:hover{
    background: #none!important;
    color: #333!important;
}
.menu_wrapper li.el-menu-item.second-item.is-active{
    background: none!important;
    color: #333!important;
}
.menu_wrapper i.el-icon.el-sub-menu__icon-more {
    color: #fff;
}
/* nb16 */
.menu_wrapper .menu_view {


    margin-top:20px;
    width:90%;
    margin-left:auto;
    margin-right:auto;

}
.menu_wrapper  .el-sub-menu__title {
  position:relative!important;
width:100%;
 padding-left:25px!important;
}


.menu_wrapper .el-sub-menu .el-sub-menu__icon-arrow {
    display:none;
}
.menu_wrapper i.iconfont{
  color:#685722;
  z-index:1
}

.menu_wrapper .el-sub-menu__title span {
  color:#685722;
  z-index:1
}



.menu_wrapper ul.el-menu.el-menu--vertical.menu_view.el-menu--vertical li.el-menu-item.first-item {
  position:relative!important;
width:100%;
 padding-left:25px!important;
}


.menu_wrapper i.iconfont{
  color:#685722;
  z-index:1
}

.menu_wrapper ul.el-menu.el-menu--vertical.menu_view.el-menu--vertical li.el-menu-item.first-item span {
  color:#685722;
  z-index:1
}

.menu_wrapper li.el-sub-menu.is-active.is-opened.first-item .el-sub-menu__title i.iconfont{
  color:#5C2712;
  z-index:1
}

.menu_wrapper li.el-sub-menu.is-active.is-opened.first-item .el-sub-menu__title span {
  color:#5C2712;
  z-index:1
}
/* 单个选中一级标题 */
.menu_wrapper  /* ul.el-menu.el-menu--vertical.menu_view.el-menu--vertical li.el-menu-item.is-active.first-item {
  position:relative!important;
width:100%;
 padding-left:25px!important;
}
.menu_wrapper ul.el-menu.el-menu--vertical.menu_view.el-menu--vertical li.el-menu-item.is-active.first-item ::before{
  content: '';
    background: url(http://clfile.zggen.cn/20250829/4ecdd6dae6774e6193a0a685caa69177.png);
    background-repeat: no-repeat;
    background-position: left;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
   
    width:100%;
    height: 100%;
    text-align: center;
    line-height: 100px !important;
    font-size: 24px !important;
    padding: 0px !important;
    position: absolute !important;
    top: 50%;
    left: 49.5%;
    transform: translate(-50%, -50%);
 
} */
.menu_wrapper li.el-menu-item.second-item.is-active {
  color:#685722!important;
  background:none!important;
}
.menu_wrapper li.el-menu-item.second-item.is-active {
  color:#685722!important;
  background:none!important;
  position:relative;
}



.menu_wrapper li.el-menu-item.second-item {
    position:relative;
    margin-bottom:0px!important;
    margin-top:0px!important;
}


.menu_wrapper ul.el-menu.el-menu--vertical.menu_view.el-menu--vertical li.el-menu-item.is-active.first-item {
background: #FFCCB4!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #9B7351;
}

.menu_wrapper li.el-sub-menu.is-active.is-opened.first-item .el-sub-menu__title {
    background: #FFCCB4!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #9B7351;
}



.menu_wrapper li.el-sub-menu.is-active.is-opened.first-item ul.el-menu.el-menu--inline {
    background: #FFCCB4!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #9B7351;
margin-top:10px;
padding:10px;
}

.menu_wrapper li.el-sub-menu.is-active.is-opened.first-item ul.el-menu.el-menu--inline li.el-menu-item.is-active.second-item {
   background: #F7CD55!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #685722; 

    
}


</style>