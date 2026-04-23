<template>
	<div class="login_view">

<div class="rightdiv">
 <div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}</div>
    <div class="tip">请登录以继续</div>
     

 
				<div class="form-item userName" v-if="loginType==1">
					<div class="label">
						账号：
					</div>
					<el-input class="item-input" v-model="loginForm.username" placeholder="请输入账号" name="username" />
				</div>

   
				<div class="form-item password" v-if="loginType==1">
					<div class="label">
						密码：
					</div>
					<el-input class="item-input" v-model="loginForm.password" type="password" show-password placeholder="请输入密码" @keydown.enter.native="handleLogin"  />
				</div>



				<div class="form-item roles" v-if="userList.length>1">
				  <el-radio class="role" v-for="(item,index) in userList" :key="index" v-model="loginForm.role"
					:label="item.roleName">{{item.roleName}}</el-radio>
				</div>

				<el-button class="login" v-if="loginType==1" @click="handleLogin">登录</el-button>


     <div class="forget-row">
        <div class="register-row">

        </div>

    </div>
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
</div>

<div class="circle1"></div>
<div class="circle2"></div>   


	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
		onUnmounted,
	} from "vue";
	import { useStore } from 'vuex'
	const store = useStore()
	const projectName = ref(`朝阳事事通活动管理子系统研发`)
	const userList = ref([])
	const menus = ref([])
	const loginForm = ref({
		role: '',
		username: '',
		password: ''
	})
	const tableName = ref('')
	const loginType = ref(1)
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const handleLogin = () => {
		if (!loginForm.value.username) {
			context?.$toolUtil.message('请输入用户名', 'error')
			
			return;
		}
		if (!loginForm.value.password) {
			context?.$toolUtil.message('请输入密码', 'error')
			return;
		}
		if (userList.value.length > 1) {
			if (!loginForm.value.role) {
				context?.$toolUtil.message('请选择角色', 'error')
				verifySlider.value.reset()
				return;
			}
			for (let i = 0; i < menus.value.length; i++) {
				if (menus.value[i].roleName == loginForm.value.role) {
					tableName.value = menus.value[i].pathName||menus.value[i].tableName;
				}
			}
		} else {
			tableName.value = userList.value[0].pathName||userList.value[0].tableName;
			loginForm.value.role = userList.value[0].roleName;
		}
		login()
	}
	const login = () => {
		context?.$http({
			url: `${tableName.value}/login?username=${loginForm.value.username}&password=${loginForm.value.password}`,
			method: 'post'
		}).then(res => {
			context?.$toolUtil.storageSet("Token", res.data.token);
			context?.$toolUtil.storageSet("role", loginForm.value.role);
			context?.$toolUtil.storageSet("sessionTable", tableName.value);
			context?.$toolUtil.storageSet("adminName", loginForm.value.username);
            //vuex中获取用户信息并保存
			store.dispatch('user/getSession').then(res=>{
                context?.$router.push('/')
            })
		}, err => {
		})
	}
	//获取菜单
	const getMenu=()=> {
      let params = {
        page: 1,
        limit: 1,
        sort: 'id',
      }

      context?.$http({
        url: "menu/list",
        method: "get",
        params: params
      }).then(res => {
          menus.value = JSON.parse(res.data.data.list[0].menujson)
          for (let i = 0; i < menus.value.length; i++) {
            if (menus.value[i].hasBackLogin=='是') {
              userList.value.push(menus.value[i])
            }
          }
			loginForm.value.role = userList.value[0].roleName
          context?.$toolUtil.storageSet("menus", JSON.stringify(menus.value));
      })
    }
	//初始化
	const init = () => {
		getMenu();
	}
	onMounted(()=>{
		init()


	})
</script>

<style lang="scss">
	.login_view {
        background-image: url("http://clfile.zggen.cn/20260318/3c048763d7e74cfdaaa76c9840c680a4.jpg")!important;
	}
.login_view {
   background-color:none;
    /* min-height: 1080px; */
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    min-height:100vh ;
}

.login_view .form {
    box-shadow: none;
    padding: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    position: relative;
    overflow: hidden;
}

.login_view .projectName {
    font-size: 22px;
    line-height: 30px !important;
    font-weight: 700;
    width: 96% !important;
    text-align: center;
    margin-top: 20px;
}

.login_view .tip {
    font-size: 14px;
    width: 100%;
    text-align: center;
    margin-top: 10px;
    color: #666;
}

.login_view .form-item {
   
    display: flex;
    align-items: center;
    margin-top: 20px;
    border: 1px solid #eee;
    padding: 0px;
    border-radius: 6px;
    line-height: 40px;
}

.login_view .el-input__wrapper {
    border: none;
    outline: none;
    box-shadow: none!important;
}

.login_view .label {
    background: #eaf7f3;
    color: #7ab8a3;
    padding: 0 10px;
}

.login_view .code-info {
    width: 120px;
    background-image: linear-gradient(135deg, #98D7C2 0%, #E8C7C7 100%);
    flex-shrink: 0;
    display: flex;
    justify-content: space-around;
    font-size: 20px;
    position: absolute;
    right: -140px;
    border-radius: 10px;
}

.login_view .form-item.code {
    margin-right: 140px;
    position: relative;
}

.login_view .form-item.roles {
    position: relative;
    background: none;
    border: none;
    display: flex;
    gap: 20px;
    padding: 0;
    margin-top: 50px;
}

.login_view .el-radio.role {
    background: #fff;
    border: 1px solid #eee;
    padding: 10px;
    flex: 1;
    margin-right: 0;
    border-radius: 8px;
}

.login_view .form-item.roles:before {
    content: '选择角色';
    position: absolute;
    top: -40px;
    left: 0;
}

.login_view .login {
    width: 100%;
    margin-top: 20px;
    height: 50px;
    background: var(--theme);
    border: none;
    color: #fff;
    font-size: 18px;
}
.login_view .el-button.face{
    width: 100%;
    margin-top: 20px;
    height: 50px;
    background: var(--theme);
    border: none;
    color: #fff;
    font-size: 18px;
    margin-left: 0;
}

.login_view .forget-row {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
}

.login_view .register {
    background: none;
    border: none;
}

.login_view .forget {
    background: none;
    border: 0;
}

.login_view .form-circle1 {
    position: absolute;
    right: -34px;
    top: -32px;
    background: #dff6e9;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}

.login_view .form-circle2 {
    position: absolute;
    left: -34px;
    bottom: -32px;
    background: #f7efeb;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}

.login_view .logo {
    background: url(http://clfile.zggen.cn/20250725/889d208e5ddd4107bce6600713cdf6d1.webp);
    background-size: 100% 100%;
    width: 80px;
    height: 80px;
    animation: float 3s ease-in-out infinite;
}

.login_view .circle1 {
    position: absolute;
    left: 100px;
    top: 100px;
    background: #daf4dc;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    z-index: 1;
    animation: float 4s ease-in-out infinite;
}

.login_view .circle2 {
    position: absolute;
    right: 100px;
    bottom: 100px;
    background: #EBEFD9;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    z-index: 0;
    animation: float 5s ease-in-out infinite;
}

@keyframes float{
    0%,100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
 }


.circle1 {
    display:none;
}

.circle2 {
    display:none;
}


.login_view .form {
   width:550px!important;
    height: 650px!important;
    background:#FCF6ED!important;
       overflow-y: auto; /* 当home子盒子内容超出时出现垂直滚动条 */
  /* 新增 - 隐藏所有滚动条 */
  scrollbar-width: none; /* Firefox 隐藏滚动条 */
  -ms-overflow-style: none; /* IE/Edge 隐藏滚动条 */
box-shadow:0px!important;
border-radius: 20px !important;
border: 1px solid #837E64!important;
}
.login_view .logo {
    display:none;
}


.form-circle1 {
        display:none;
}

.form-circle2 {
        display:none;
}

.form-circle2 {
            display:none;
}

.login_view .projectName {
     width: 100%;
height: 25px;
font-family: Source Han Sans, Source Han Sans!important;
font-weight: 500!important;
font-size: 28px;
color: #000000;
line-height: 20px;
text-align: center;
font-style: normal;
text-transform: none;

}

.login_view .tip {
        display:none
}

.login_view .form-item{
    width:400px!important;
    height:40px;
    margin-left:120px;
    align-items: flex-start!important;   
    background: #fff;
    border: 1px solid #eee!important;
}

.login_view .label {
        height:40px!important;
}

.login_view svg {
        width:20px!important;
        
}

.login_view .el-input.item-input {
        height:40px!important;
}

.login_view button.el-button.login {
    width: 400px;
height: 60px;
background: var(--theme);
border-radius: 5px 5px 5px 5px;
margin-left:auto!important;
margin-right: auto!important;
    display: block!important;
}

.login_view button.el-button.face {
        width: 400px!important;
height: 60px!important;
background: var(--theme);
border-radius: 5px 5px 5px 5px!important;
    margin-left:auto !important;
    margin-right:auto !important;
    display: block!important;
}
.login_view .form {
    display: block; /* 覆盖 flex 布局 */
    overflow: auto; /* 创建新的 BFC */
    position: relative; /* 保留定位 */
    /* 其他原有属性保持不变 */
}

.login_view .form-item.userName {
    margin:40px auto;
}



.login_view .code-info {
    width: 120px;
    background-image: linear-gradient(135deg, #98D7C2 0%, #E8C7C7 100%);
    flex-shrink: 0;
    display: flex
;
    justify-content: space-around;
    font-size: 20px;
    position: absolute;
    right: -0px!important;
    border-radius:0px!important;
    height:40px!important;
}
.login_view button.el-button.login {
    margin-top:40px;
    
}

.login_view button.el-button.face {
    margin-top:40px!important;
    
}
.login_view .form-item{
    margin:0px auto!important;
}

.login_view .projectName {
    margin:50px auto 40px auto!important;
}
.login_view .forget-row {
    width:400px!important;
    margin-left:auto;
    margin-right:auto
}



.login_view button.el-button.register {
    padding:0px;
}
.login_view .label {
    background:none!important;
    border: 1px solid #9CA3AF;
    border-right:none!important;
    background: #FFFFFF;
    border-radius: 5px 0 0 5px;
}

.login_view .el-input.item-input {
    height:40px!important;
   border: 1px solid #9CA3AF;
       border-left:none!important;
      border-radius: 0 5px 5px 0;
}

.login_view .code-info {
      border-radius: 5px 0 0 5px!important;
}
.login_view .wenzi {
    margin:40px auto 5px auto;
   width: 400px;
height: 13px;
font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 14px;
color: #9CA3AF;
line-height: 12px;
text-align: left;
font-style: normal;
text-transform: none;
}


.login_view ::before {
 display:none;
}


.login_view .form-item.roles {
 background:none;
border-radius: 10px 10px 10px 10px;
border: 1px solid #837E64!important;
 width:400px!important;
 height:40px !important;
}

.login_view .form-item.roles .label{
 
border:none!important;
}

.login_view .el-select {
 border:none!important;
 margin-top:auto;
 margin-bottom:auto;
}

.login_view .el-select__selection {
  border:none!important;
 margin-top:auto!important;
 margin-bottom:auto
}
.login_view i.el-icon {
color:#0949f7;
}


.login_view .label {
    width:150px;
    color: #000000!important;
}

.login_view .form-item.roles {
margin-top:20px!important;
}

.login_view .form-item.userName {
    margin-top:20px!important;
}

.login_view .form-item.password {
    margin-top:20px!important;
}

.login_view .form-item.code {
    margin-top:20px!important;
}







.login_view button.el-button.face {

border-radius: 5px 5px 5px 5px;
}
.login_view button.el-button.login span {
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 28px;
color: var(--theme-fontcolor);
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}

.login_view button.el-button.face span{
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 28px;
color: var(--theme-fontcolor);
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}
/* nb19 */

.login_view .form-item.roles .role {
    text-align:center;
    background: none;
border-radius: 5px 5px 5px 5px;
color: #807C6D;
border: 1px solid #807C6D;
 margin-top:auto;
margin-bottom:auto;
}

.login_view .form-item.roles .role.tabActive {
    background: #87C3FF;
    color:#FFF;
}

/* 父元素 */
.login_view .form-item.roles {
  display: flex !important; /* 启用弹性布局 */
  flex-wrap: nowrap; /* 禁止换行 */
  justify-content: flex-start; /* 可以改为space-between, space-evenly, etc. */
  box-sizing: border-box; /* 确保内边距和边框不会影响宽度 */
  padding:0 5px;
}

/* 每个子元素 */
.login_view .form-item.roles .role {
   flex-grow: 1; /* 可以扩展 */
  flex-shrink: 1; /* 可以缩小 */
  flex-basis: 0; /* 初始宽度为0，允许根据内容来调整 */
  max-width: 100%; /* 确保宽度不会超出父元素 */
  box-sizing: border-box;
  padding: 0px;
  text-align: center;
  white-space: nowrap; /* 防止换行 */
}
.login_view .form{
    display:flex;
}
/* nb23 */
/* 新增右边盒子 */
.login_view .rightdiv {
    margin-left:auto;
    width:42.8%;
    height:100%;
    display:flex;
    align-items:center;
    justify-content:center;
}
.login_view .form-item.roles .role{
    display:flex;
    justify-content:center
}
.login_view .form-item.roles .role .el-radio__inner {
    background:none;
}


label.el-radio.is-checked.role{
    background:#F7CD55!important;

}

label.el-radio.is-checked.role  span.el-radio__label {
    color:#000;
}
.el-radio__input.is-checked .el-radio__inner:after {
   background: #3C524B; 

}

label.el-radio.is-checked.role span.el-radio__inner {
    background:#9BD5CB!important;
}

.login_view .form-item.userName
{
    border: 1px solid #837E64!important;
    background:none;
}

.login_view  .form-item.password {
    background:none;
     border: 1px solid #837E64!important;
}

.login_view  .form-item.code {
     border: 1px solid #837E64!important;
    background:none;
}
.login_view .el-input__wrapper{
    
    background:none;
}
.login_view .el-input.item-input{
    margin-left:1px;
    border:none!important;
}
.login_view .label {
    margin-left:5px;
    background: #F7CC54!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #685722!important;
height:30px!important;
line-height:30px;
margin-top:auto;
margin-bottom:auto;
text-align:center;
}
.login_view button.el-button.login {
    background: #F7CD55;
border-radius: 10px 10px 10px 10px;
border: 1px solid #837E64;
}
.login_view button.el-button.face {
    background: #F7CD55;
border-radius: 10px 10px 10px 10px;
border: 1px solid #837E64;
}
</style>