package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.LishihuodongEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.LishihuodongView;


/**
 * 历史活动
 *
 * @author 
 * @email 
 * @date 2026-04-08 16:03:10
 */
public interface LishihuodongService extends IService<LishihuodongEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<LishihuodongView> selectListView(Wrapper<LishihuodongEntity> wrapper);
   	
   	LishihuodongView selectView(@Param("ew") Wrapper<LishihuodongEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<LishihuodongEntity> wrapper);
   	
   
}

