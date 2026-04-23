package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.LishihuodongDao;
import com.cl.entity.LishihuodongEntity;
import com.cl.service.LishihuodongService;
import com.cl.entity.view.LishihuodongView;

@Service("lishihuodongService")
public class LishihuodongServiceImpl extends ServiceImpl<LishihuodongDao, LishihuodongEntity> implements LishihuodongService {

    	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<LishihuodongEntity> page = this.selectPage(
                new Query<LishihuodongEntity>(params).getPage(),
                new EntityWrapper<LishihuodongEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<LishihuodongEntity> wrapper) {
		  Page<LishihuodongView> page =new Query<LishihuodongView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<LishihuodongView> selectListView(Wrapper<LishihuodongEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public LishihuodongView selectView(Wrapper<LishihuodongEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}
	
	


}
