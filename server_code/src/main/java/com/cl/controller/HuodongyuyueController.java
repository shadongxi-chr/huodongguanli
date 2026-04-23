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

import com.cl.entity.HuodongyuyueEntity;
import com.cl.entity.view.HuodongyuyueView;

import com.cl.service.HuodongyuyueService;
import com.cl.service.TokenService;

/**
 * 活动预约
 * 后端接口
 * @author 
 * @email 
 * @date 2026-04-08 16:03:09
 */
@RestController
@RequestMapping("/huodongyuyue")
public class HuodongyuyueController {
    @Autowired
    private HuodongyuyueService huodongyuyueService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,HuodongyuyueEntity huodongyuyue,
                                                                                                                                                                                                                                    HttpServletRequest request){
                    String tableName = request.getSession().getAttribute("tableName").toString();
                                                                                                                                                                                                                                                                                                        if(tableName.equals("yonghu")) {
                    huodongyuyue.setYonghuming((String)request.getSession().getAttribute("username"));
                                    }
                                                                                                                                                    EntityWrapper<HuodongyuyueEntity> ew = new EntityWrapper<HuodongyuyueEntity>();
                                                                                                                                                                                                                                                                                                                                                                
        
        
        PageUtils page = huodongyuyueService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, huodongyuyue), params), params));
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
    public R list(@RequestParam Map<String, Object> params,HuodongyuyueEntity huodongyuyue,
		HttpServletRequest request){
        EntityWrapper<HuodongyuyueEntity> ew = new EntityWrapper<HuodongyuyueEntity>();

		PageUtils page = huodongyuyueService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, huodongyuyue), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( HuodongyuyueEntity huodongyuyue){
       	EntityWrapper<HuodongyuyueEntity> ew = new EntityWrapper<HuodongyuyueEntity>();
      	ew.allEq(MPUtil.allEQMapPre( huodongyuyue, MPUtil.camelToSnake("huodongyuyue")));
        return R.ok().put("data", huodongyuyueService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(HuodongyuyueEntity huodongyuyue){
        EntityWrapper< HuodongyuyueEntity> ew = new EntityWrapper< HuodongyuyueEntity>();
 		ew.allEq(MPUtil.allEQMapPre( huodongyuyue, MPUtil.camelToSnake("huodongyuyue")));
		HuodongyuyueView huodongyuyueView =  huodongyuyueService.selectView(ew);
		return R.ok("查询活动预约成功").put("data", huodongyuyueView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        HuodongyuyueEntity huodongyuyue = huodongyuyueService.selectById(id);
		huodongyuyue = huodongyuyueService.selectView(new EntityWrapper<HuodongyuyueEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(huodongyuyue,deSens);
        return R.ok().put("data", huodongyuyue);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        HuodongyuyueEntity huodongyuyue = huodongyuyueService.selectById(id);
		huodongyuyue = huodongyuyueService.selectView(new EntityWrapper<HuodongyuyueEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(huodongyuyue,deSens);
        return R.ok().put("data", huodongyuyue);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增活动预约")
    public R save(@RequestBody HuodongyuyueEntity huodongyuyue, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(huodongyuyue);
        huodongyuyueService.insert(huodongyuyue);
        return R.ok().put("data",huodongyuyue.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增活动预约")
    @RequestMapping("/add")
    public R add(@RequestBody HuodongyuyueEntity huodongyuyue, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(huodongyuyue);
        huodongyuyueService.insert(huodongyuyue);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改活动预约")
    public R update(@RequestBody HuodongyuyueEntity huodongyuyue, HttpServletRequest request){
        //ValidatorUtils.validateEntity(huodongyuyue);
        huodongyuyueService.updateById(huodongyuyue);//全部更新
        return R.ok();
    }

    /**
     * 审核
     */
    @RequestMapping("/shBatch")
    @Transactional
    @SysLog("审核活动预约")
    public R update(@RequestBody Long[] ids, @RequestParam String sfsh, @RequestParam String shhf){
        List<HuodongyuyueEntity> list = new ArrayList<HuodongyuyueEntity>();
        for(Long id : ids) {
            HuodongyuyueEntity huodongyuyue = huodongyuyueService.selectById(id);
            huodongyuyue.setSfsh(sfsh);
            huodongyuyue.setShhf(shhf);
            list.add(huodongyuyue);
        }
        huodongyuyueService.updateBatchById(list);
        return R.ok();
    }


    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除活动预约")
    public R delete(@RequestBody Long[] ids){
        huodongyuyueService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	








}
