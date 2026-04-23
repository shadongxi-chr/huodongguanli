package com.cl.entity.view;

import com.cl.entity.HuodongleixingEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 活动类型
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
@TableName("huodongleixing")
public class HuodongleixingView  extends HuodongleixingEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public HuodongleixingView(){
	}
 
 	public HuodongleixingView(HuodongleixingEntity huodongleixingEntity){
 	try {
			BeanUtils.copyProperties(this, huodongleixingEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
