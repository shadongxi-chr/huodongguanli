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

import com.cl.entity.YiyuyuehuodongEntity;
import com.cl.entity.view.YiyuyuehuodongView;

import com.cl.service.YiyuyuehuodongService;
import com.cl.service.TokenService;

/**
 * 已预约活动
 * 后端接口
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
@RestController
@RequestMapping("/yiyuyuehuodong")
public class YiyuyuehuodongController {
    @Autowired
    private YiyuyuehuodongService yiyuyuehuodongService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,YiyuyuehuodongEntity yiyuyuehuodong,
                                                                                                                                                                                                            HttpServletRequest request){
                    String tableName = request.getSession().getAttribute("tableName").toString();
                                                                                                                                                                                                                                                                                                        if(tableName.equals("yonghu")) {
                    yiyuyuehuodong.setYonghuming((String)request.getSession().getAttribute("username"));
                                    }
                                                                                            EntityWrapper<YiyuyuehuodongEntity> ew = new EntityWrapper<YiyuyuehuodongEntity>();
                                                                                                                                                                                                                                                                                                                        
        
        
        PageUtils page = yiyuyuehuodongService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, yiyuyuehuodong), params), params));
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
    public R list(@RequestParam Map<String, Object> params,YiyuyuehuodongEntity yiyuyuehuodong,
		HttpServletRequest request){
        EntityWrapper<YiyuyuehuodongEntity> ew = new EntityWrapper<YiyuyuehuodongEntity>();

		PageUtils page = yiyuyuehuodongService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, yiyuyuehuodong), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( YiyuyuehuodongEntity yiyuyuehuodong){
       	EntityWrapper<YiyuyuehuodongEntity> ew = new EntityWrapper<YiyuyuehuodongEntity>();
      	ew.allEq(MPUtil.allEQMapPre( yiyuyuehuodong, MPUtil.camelToSnake("yiyuyuehuodong")));
        return R.ok().put("data", yiyuyuehuodongService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(YiyuyuehuodongEntity yiyuyuehuodong){
        EntityWrapper< YiyuyuehuodongEntity> ew = new EntityWrapper< YiyuyuehuodongEntity>();
 		ew.allEq(MPUtil.allEQMapPre( yiyuyuehuodong, MPUtil.camelToSnake("yiyuyuehuodong")));
		YiyuyuehuodongView yiyuyuehuodongView =  yiyuyuehuodongService.selectView(ew);
		return R.ok("查询已预约活动成功").put("data", yiyuyuehuodongView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        YiyuyuehuodongEntity yiyuyuehuodong = yiyuyuehuodongService.selectById(id);
		yiyuyuehuodong = yiyuyuehuodongService.selectView(new EntityWrapper<YiyuyuehuodongEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(yiyuyuehuodong,deSens);
        return R.ok().put("data", yiyuyuehuodong);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        YiyuyuehuodongEntity yiyuyuehuodong = yiyuyuehuodongService.selectById(id);
		yiyuyuehuodong = yiyuyuehuodongService.selectView(new EntityWrapper<YiyuyuehuodongEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(yiyuyuehuodong,deSens);
        return R.ok().put("data", yiyuyuehuodong);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增已预约活动")
    public R save(@RequestBody YiyuyuehuodongEntity yiyuyuehuodong, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(yiyuyuehuodong);
        yiyuyuehuodongService.insert(yiyuyuehuodong);
        return R.ok().put("data",yiyuyuehuodong.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增已预约活动")
    @RequestMapping("/add")
    public R add(@RequestBody YiyuyuehuodongEntity yiyuyuehuodong, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(yiyuyuehuodong);
        yiyuyuehuodongService.insert(yiyuyuehuodong);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改已预约活动")
    public R update(@RequestBody YiyuyuehuodongEntity yiyuyuehuodong, HttpServletRequest request){
        //ValidatorUtils.validateEntity(yiyuyuehuodong);
        yiyuyuehuodongService.updateById(yiyuyuehuodong);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除已预约活动")
    public R delete(@RequestBody Long[] ids){
        yiyuyuehuodongService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	








}
