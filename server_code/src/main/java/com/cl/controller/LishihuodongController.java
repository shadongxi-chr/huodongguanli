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

import com.cl.entity.LishihuodongEntity;
import com.cl.entity.view.LishihuodongView;

import com.cl.service.LishihuodongService;
import com.cl.service.TokenService;

/**
 * 历史活动
 * 后端接口
 * @author 
 * @email 
 * @date 2026-04-08 16:03:10
 */
@RestController
@RequestMapping("/lishihuodong")
public class LishihuodongController {
    @Autowired
    private LishihuodongService lishihuodongService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,LishihuodongEntity lishihuodong,
                                                                                                                                                                                                            HttpServletRequest request){
                    String tableName = request.getSession().getAttribute("tableName").toString();
                                                                                                                                                                                                                                                                                                        if(tableName.equals("yonghu")) {
                    lishihuodong.setYonghuming((String)request.getSession().getAttribute("username"));
                                    }
                                                                                            EntityWrapper<LishihuodongEntity> ew = new EntityWrapper<LishihuodongEntity>();
                                                                                                                                                                                                                                                                                                                        
        
        
        PageUtils page = lishihuodongService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, lishihuodong), params), params));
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
    public R list(@RequestParam Map<String, Object> params,LishihuodongEntity lishihuodong,
		HttpServletRequest request){
        EntityWrapper<LishihuodongEntity> ew = new EntityWrapper<LishihuodongEntity>();

		PageUtils page = lishihuodongService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, lishihuodong), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( LishihuodongEntity lishihuodong){
       	EntityWrapper<LishihuodongEntity> ew = new EntityWrapper<LishihuodongEntity>();
      	ew.allEq(MPUtil.allEQMapPre( lishihuodong, MPUtil.camelToSnake("lishihuodong")));
        return R.ok().put("data", lishihuodongService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(LishihuodongEntity lishihuodong){
        EntityWrapper< LishihuodongEntity> ew = new EntityWrapper< LishihuodongEntity>();
 		ew.allEq(MPUtil.allEQMapPre( lishihuodong, MPUtil.camelToSnake("lishihuodong")));
		LishihuodongView lishihuodongView =  lishihuodongService.selectView(ew);
		return R.ok("查询历史活动成功").put("data", lishihuodongView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        LishihuodongEntity lishihuodong = lishihuodongService.selectById(id);
		lishihuodong = lishihuodongService.selectView(new EntityWrapper<LishihuodongEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(lishihuodong,deSens);
        return R.ok().put("data", lishihuodong);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        LishihuodongEntity lishihuodong = lishihuodongService.selectById(id);
		lishihuodong = lishihuodongService.selectView(new EntityWrapper<LishihuodongEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(lishihuodong,deSens);
        return R.ok().put("data", lishihuodong);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增历史活动")
    public R save(@RequestBody LishihuodongEntity lishihuodong, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(lishihuodong);
        lishihuodongService.insert(lishihuodong);
        return R.ok().put("data",lishihuodong.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增历史活动")
    @RequestMapping("/add")
    public R add(@RequestBody LishihuodongEntity lishihuodong, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(lishihuodong);
        lishihuodongService.insert(lishihuodong);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改历史活动")
    public R update(@RequestBody LishihuodongEntity lishihuodong, HttpServletRequest request){
        //ValidatorUtils.validateEntity(lishihuodong);
        lishihuodongService.updateById(lishihuodong);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除历史活动")
    public R delete(@RequestBody Long[] ids){
        lishihuodongService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	








}
