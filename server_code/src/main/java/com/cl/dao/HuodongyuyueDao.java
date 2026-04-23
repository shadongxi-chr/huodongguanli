package com.cl.dao;

import com.cl.entity.HuodongyuyueEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.HuodongyuyueView;


/**
 * 活动预约
 * 
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
public interface HuodongyuyueDao extends BaseMapper<HuodongyuyueEntity> {
	
	List<HuodongyuyueView> selectListView(@Param("ew") Wrapper<HuodongyuyueEntity> wrapper);

	List<HuodongyuyueView> selectListView(Pagination page,@Param("ew") Wrapper<HuodongyuyueEntity> wrapper);
	
	HuodongyuyueView selectView(@Param("ew") Wrapper<HuodongyuyueEntity> wrapper);


}
