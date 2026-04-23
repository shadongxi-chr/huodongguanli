package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.HuodongyuyueEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.HuodongyuyueView;


/**
 * 活动预约
 *
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
public interface HuodongyuyueService extends IService<HuodongyuyueEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<HuodongyuyueView> selectListView(Wrapper<HuodongyuyueEntity> wrapper);
   	
   	HuodongyuyueView selectView(@Param("ew") Wrapper<HuodongyuyueEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<HuodongyuyueEntity> wrapper);
   	
   
}

