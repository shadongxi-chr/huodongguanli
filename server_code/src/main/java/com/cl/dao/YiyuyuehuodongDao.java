package com.cl.dao;

import com.cl.entity.YiyuyuehuodongEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YiyuyuehuodongView;


/**
 * 已预约活动
 * 
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
public interface YiyuyuehuodongDao extends BaseMapper<YiyuyuehuodongEntity> {
	
	List<YiyuyuehuodongView> selectListView(@Param("ew") Wrapper<YiyuyuehuodongEntity> wrapper);

	List<YiyuyuehuodongView> selectListView(Pagination page,@Param("ew") Wrapper<YiyuyuehuodongEntity> wrapper);
	
	YiyuyuehuodongView selectView(@Param("ew") Wrapper<YiyuyuehuodongEntity> wrapper);


}
