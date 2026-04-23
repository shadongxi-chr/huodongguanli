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


import com.cl.dao.YiyuyuehuodongDao;
import com.cl.entity.YiyuyuehuodongEntity;
import com.cl.service.YiyuyuehuodongService;
import com.cl.entity.view.YiyuyuehuodongView;

@Service("yiyuyuehuodongService")
public class YiyuyuehuodongServiceImpl extends ServiceImpl<YiyuyuehuodongDao, YiyuyuehuodongEntity> implements YiyuyuehuodongService {

    	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<YiyuyuehuodongEntity> page = this.selectPage(
                new Query<YiyuyuehuodongEntity>(params).getPage(),
                new EntityWrapper<YiyuyuehuodongEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<YiyuyuehuodongEntity> wrapper) {
		  Page<YiyuyuehuodongView> page =new Query<YiyuyuehuodongView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<YiyuyuehuodongView> selectListView(Wrapper<YiyuyuehuodongEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public YiyuyuehuodongView selectView(Wrapper<YiyuyuehuodongEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}
	
	


}
