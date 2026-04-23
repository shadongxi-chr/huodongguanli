import {
	createRouter,
	createWebHashHistory
} from 'vue-router'
import login from '@/views/login.vue'
import index from '@/views/index.vue'
import HomeView from '@/views/HomeView.vue'
export const routes = [{
		path: '/login',
		name: 'login',
        meta: { title: '登录' },
		component: login
	},{
		path: '/',
		name: '首页',
        meta: { title: '首页' },
		component: index,
		children: [{
			path: '/',
			name: 'home',
			component: HomeView,
			meta: {
				affix: true,
                title: '首页'
			}
		}, {
			path: '/updatepassword',
			name: 'updatepassword',
            meta: { title: '修改密码' },
			component: () => import('../views/updatepassword.vue')
		}

		,{
			path: '/usersCenter',
			name: 'usersCenter',
            meta: { title: '管理员个人中心' },
			component: ()=>import('@/views/users/center')
		}
		,{
			path: '/huodongyuyue',
			name: 'huodongyuyue',
            meta: { title: '活动预约' },
			component: ()=>import('@/views/huodongyuyue/list')
		}
		,{
			path: '/lishihuodong',
			name: 'lishihuodong',
            meta: { title: '历史活动' },
			component: ()=>import('@/views/lishihuodong/list')
		}
		,{
			path: '/yiyuyuehuodong',
			name: 'yiyuyuehuodong',
            meta: { title: '已预约活动' },
			component: ()=>import('@/views/yiyuyuehuodong/list')
		}
		,{
			path: '/yonghu',
			name: 'yonghu',
            meta: { title: '用户' },
			component: ()=>import('@/views/yonghu/list')
		}
		,{
			path: '/shequhuodong',
			name: 'shequhuodong',
            meta: { title: '社区活动' },
			component: ()=>import('@/views/shequhuodong/list')
		}
		,{
			path: '/syslog',
			name: 'syslog',
            meta: { title: '操作日志' },
			component: ()=>import('@/views/syslog/list')
		}
        ,{
            path: '/menu',
            name: 'menu',
            meta: { title: '菜单权限管理' },
            component: ()=>import('@/views/menu_manage/list')
        }
		,{
			path: '/users',
			name: 'users',
            meta: { title: '管理员' },
			component: ()=>import('@/views/users/list')
		}
		,{
			path: '/huodongleixing',
			name: 'huodongleixing',
            meta: { title: '活动类型' },
			component: ()=>import('@/views/huodongleixing/list')
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
