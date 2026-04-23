package com.cl.entity.view;

import com.cl.entity.YiyuyuehuodongEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 已预约活动
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
@TableName("yiyuyuehuodong")
public class YiyuyuehuodongView  extends YiyuyuehuodongEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public YiyuyuehuodongView(){
	}
 
 	public YiyuyuehuodongView(YiyuyuehuodongEntity yiyuyuehuodongEntity){
 	try {
			BeanUtils.copyProperties(this, yiyuyuehuodongEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
