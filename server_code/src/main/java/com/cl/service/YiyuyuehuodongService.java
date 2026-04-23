package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.YiyuyuehuodongEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YiyuyuehuodongView;


/**
 * 已预约活动
 *
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
public interface YiyuyuehuodongService extends IService<YiyuyuehuodongEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<YiyuyuehuodongView> selectListView(Wrapper<YiyuyuehuodongEntity> wrapper);
   	
   	YiyuyuehuodongView selectView(@Param("ew") Wrapper<YiyuyuehuodongEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<YiyuyuehuodongEntity> wrapper);
   	
   
}

