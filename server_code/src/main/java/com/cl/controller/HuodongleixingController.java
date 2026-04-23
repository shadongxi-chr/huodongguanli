package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.*;
import java.lang.*;
import java.math.*;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletRequest;
import java.io.IOException;

import com.cl.utils.*;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;
import com.cl.annotation.SysLog;

import com.cl.entity.HuodongleixingEntity;
import com.cl.entity.view.HuodongleixingView;

import com.cl.service.HuodongleixingService;
import com.cl.service.TokenService;

/**
 * 活动类型
 * 后端接口
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
@RestController
@RequestMapping("/huodongleixing")
public class HuodongleixingController {
    @Autowired
    private HuodongleixingService huodongleixingService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,HuodongleixingEntity huodongleixing,
                                            HttpServletRequest request){
                                    EntityWrapper<HuodongleixingEntity> ew = new EntityWrapper<HuodongleixingEntity>();
                                                        
        
        
        PageUtils page = huodongleixingService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, huodongleixing), params), params));
        Map<String, String> deSens = new HashMap<>();
                                    //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }







    /**
     * 前端列表
     */
	@IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,HuodongleixingEntity huodongleixing,
		HttpServletRequest request){
        EntityWrapper<HuodongleixingEntity> ew = new EntityWrapper<HuodongleixingEntity>();

		PageUtils page = huodongleixingService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, huodongleixing), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( HuodongleixingEntity huodongleixing){
       	EntityWrapper<HuodongleixingEntity> ew = new EntityWrapper<HuodongleixingEntity>();
      	ew.allEq(MPUtil.allEQMapPre( huodongleixing, MPUtil.camelToSnake("huodongleixing")));
        return R.ok().put("data", huodongleixingService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(HuodongleixingEntity huodongleixing){
        EntityWrapper< HuodongleixingEntity> ew = new EntityWrapper< HuodongleixingEntity>();
 		ew.allEq(MPUtil.allEQMapPre( huodongleixing, MPUtil.camelToSnake("huodongleixing")));
		HuodongleixingView huodongleixingView =  huodongleixingService.selectView(ew);
		return R.ok("查询活动类型成功").put("data", huodongleixingView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        HuodongleixingEntity huodongleixing = huodongleixingService.selectById(id);
		huodongleixing = huodongleixingService.selectView(new EntityWrapper<HuodongleixingEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(huodongleixing,deSens);
        return R.ok().put("data", huodongleixing);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        HuodongleixingEntity huodongleixing = huodongleixingService.selectById(id);
		huodongleixing = huodongleixingService.selectView(new EntityWrapper<HuodongleixingEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(huodongleixing,deSens);
        return R.ok().put("data", huodongleixing);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增活动类型")
    public R save(@RequestBody HuodongleixingEntity huodongleixing, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(huodongleixing);
        huodongleixingService.insert(huodongleixing);
        return R.ok().put("data",huodongleixing.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增活动类型")
    @RequestMapping("/add")
    public R add(@RequestBody HuodongleixingEntity huodongleixing, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(huodongleixing);
        huodongleixingService.insert(huodongleixing);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改活动类型")
    public R update(@RequestBody HuodongleixingEntity huodongleixing, HttpServletRequest request){
        //ValidatorUtils.validateEntity(huodongleixing);
        huodongleixingService.updateById(huodongleixing);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除活动类型")
    public R delete(@RequestBody Long[] ids){
        huodongleixingService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	








}
