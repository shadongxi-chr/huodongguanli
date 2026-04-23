-- MySQL dump 10.13  Distrib 5.7.44, for Linux (x86_64)
--
-- Host: localhost    Database: cl912380209
-- ------------------------------------------------------
-- Server version	5.7.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `cl912380209`
--

/*!40000 DROP DATABASE IF EXISTS `cl912380209`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `cl912380209` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `cl912380209`;

--
-- Table structure for table `config`
--

DROP TABLE IF EXISTS `config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `config` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '名称',
  `value` longtext COLLATE utf8mb4_unicode_ci COMMENT '值',
  `url` longtext COLLATE utf8mb4_unicode_ci COMMENT '链接',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='配置表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `config`
--

LOCK TABLES `config` WRITE;
/*!40000 ALTER TABLE `config` DISABLE KEYS */;
INSERT INTO `config` VALUES (1,'2026-04-08 08:03:56','swiper1','file/swiperPicture1.jpg',NULL),(2,'2026-04-08 08:03:56','swiper2','file/swiperPicture2.jpg',NULL),(3,'2026-04-08 08:03:56','swiper3','file/swiperPicture3.jpg',NULL);
/*!40000 ALTER TABLE `config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `huodongleixing`
--

DROP TABLE IF EXISTS `huodongleixing`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `huodongleixing` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huodongleixing` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='活动类型';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `huodongleixing`
--

LOCK TABLES `huodongleixing` WRITE;
/*!40000 ALTER TABLE `huodongleixing` DISABLE KEYS */;
INSERT INTO `huodongleixing` VALUES (1,'2026-04-08 08:03:56','技能提升类'),(2,'2026-04-08 08:03:56','文化娱乐类'),(3,'2026-04-08 08:03:56','健康关怀类'),(4,'2026-04-08 08:03:56','体育健身类'),(5,'2026-04-08 08:03:56','家庭互动类'),(6,'2026-04-08 08:03:56','健康宣教类'),(7,'2026-04-08 08:03:56','文化娱乐类'),(8,'2026-04-08 08:03:56','文化展示类'),(9,'2026-04-08 08:03:56','公益科普类'),(10,'2026-04-08 08:03:56','便民服务类');
/*!40000 ALTER TABLE `huodongleixing` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `huodongyuyue`
--

DROP TABLE IF EXISTS `huodongyuyue`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `huodongyuyue` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huodongmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `huodongleixing` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动类型',
  `huodongshijian` date DEFAULT NULL COMMENT '活动时间',
  `huodongdidian` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动地点',
  `hudonghuanjie` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '互动环节',
  `zhuyishixiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '注意事项',
  `huodongliucheng` longtext COLLATE utf8mb4_unicode_ci COMMENT '活动流程',
  `baomingshijian` datetime DEFAULT NULL COMMENT '报名时间',
  `yonghuming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='活动预约';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `huodongyuyue`
--

LOCK TABLES `huodongyuyue` WRITE;
/*!40000 ALTER TABLE `huodongyuyue` DISABLE KEYS */;
INSERT INTO `huodongyuyue` VALUES (1,'2026-04-08 08:03:56','智能手机基础教学','file/huodongyuyueTupian1.jpg,file/huodongyuyueTupian2.jpg,file/huodongyuyueTupian3.jpg','技能提升类','2026-04-08','长沙市岳麓区岳麓山','互动环节1','教授老人挂号、视频通话、查健康码等手机基础操作','时间：每周三9:30-11:00，地点：社区电脑室；限额15人需报名，一对一指导，发放简易操作手册，课后提供答疑','2026-04-08 16:03:56','491','蒋欣怡','是',''),(2,'2026-04-08 08:03:56','经典戏曲展演','file/huodongyuyueTupian2.jpg,file/huodongyuyueTupian3.jpg,file/huodongyuyueTupian4.jpg','文化娱乐类','2026-04-08','南宁市青秀区民族大道','互动环节2','邀请专业团队表演豫剧、京剧经典选段，适配老人审美偏好','时间：每半年1次14:00-16:00，地点：社区广场；免费参与，预留前排座位供行动不便老人使用，现场设饮水点','2026-04-08 16:03:56','769','夏浩然','是',''),(3,'2026-04-08 08:03:56','老年情绪疏导沙龙','file/huodongyuyueTupian3.jpg,file/huodongyuyueTupian4.jpg,file/huodongyuyueTupian5.jpg','健康关怀类','2026-04-08','福州市鼓楼区东街口','互动环节3','以座谈形式交流情绪调节、家庭关系处理技巧，提供心理疏导','时间：每月第二个周日10:00-11:30，地点：社区心理咨询室；限额12人需报名，全程保密，提供一对一辅导预约','2026-04-08 16:03:56','612','杨若菲','是',''),(4,'2026-04-08 08:03:56','老年健身操排练','file/huodongyuyueTupian4.jpg,file/huodongyuyueTupian5.jpg,file/huodongyuyueTupian6.jpg','体育健身类','2026-04-08','广州市天河区天河路385号','互动环节4','组织强度适中的健身操、广场舞排练，适配老年人体质','时间：每日6:30-7:30、18:30-19:30，地点：社区广场；自愿参与，配备专业领队，定期参与社区文艺汇演','2026-04-08 16:03:56','167','王浩宇','是',''),(5,'2026-04-08 08:03:56','重阳祖孙手工会','file/huodongyuyueTupian5.jpg,file/huodongyuyueTupian6.jpg,file/huodongyuyueTupian7.jpg','家庭互动类','2026-04-08','贵阳市云岩区中华中路','互动环节5','邀请老人与孙辈共同参与手工制作、趣味游戏，增进祖孙感情','时间：重阳节前10:00-11:30，地点：社区文化室；按家庭报名，每组2-3人，提供材料及零食，发放纪念礼品','2026-04-08 16:03:56','758','唐雨涵','是',''),(6,'2026-04-08 08:03:56','秋冬慢性病防控讲座','file/huodongyuyueTupian6.jpg,file/huodongyuyueTupian7.jpg,file/huodongyuyueTupian8.jpg','健康宣教类','2026-04-08','苏州市姑苏区平江路','互动环节6','邀请全科医生讲解老年慢性病秋冬养护及用药常识','时间：每周五9:00-10:30，地点：社区服务中心二楼；无需报名，60岁以上老人均可参与，现场提供养生手册及一对一咨询服务','2026-04-08 16:03:56','389','陈思远','是',''),(7,'2026-04-08 08:03:56','简易手工编织班','file/huodongyuyueTupian7.jpg,file/huodongyuyueTupian8.jpg,file/huodongyuyueTupian9.jpg','文化娱乐类','2026-04-08','拉萨市城关区北京路','互动环节7','教授老人编织围巾、收纳袋，丰富晚年生活并增进邻里互动','时间：每周二、四14:00-16:00，地点：社区文化室；限额20人需提前报名，材料由社区免费提供，成品可自行带走','2026-04-08 16:03:56','791','顾清颜','是',''),(8,'2026-04-08 08:03:56','老年书法交流展','file/huodongyuyueTupian8.jpg,file/huodongyuyueTupian9.jpg,file/huodongyuyueTupian10.jpg','文化展示类','2026-04-08','长春市朝阳区重庆路','互动环节8','展示社区老人书法作品，搭建交流平台，弘扬传统文化','时间：每年春秋季各1次，为期5天，地点：社区展厅；提前1个月征集作品，邀请专业老师点评，优秀作品可长期陈列','2026-04-08 16:03:56','589','韩雨桐','是',''),(9,'2026-04-08 08:03:56','居家防跌倒安全培训','file/huodongyuyueTupian9.jpg,file/huodongyuyueTupian10.jpg,file/huodongyuyueTupian11.jpg','公益科普类','2026-04-08','武汉市武昌区黄鹤楼附近','互动环节9','讲解老年人家居防跌倒、应急自救及防火防骗技巧','时间：每季度1次14:30-16:00，地点：社区多功能厅；可携家属参与，现场模拟演示，发放安全手册及应急小工具','2026-04-08 16:03:56','291','郑舒然','是',''),(10,'2026-04-08 08:03:56','月度社区义诊','file/huodongyuyueTupian10.jpg,file/huodongyuyueTupian11.jpg,file/huodongyuyueTupian12.jpg','便民服务类','2026-04-08','南京市玄武区中山陵附近','互动环节10','提供血压血糖检测、慢性病复诊及用药指导等基础诊疗服务','时间：每月最后一个周六8:30-11:30，地点：社区广场；无需预约，携带病历及用药清单即可，为行动不便老人提供上门预约登记','2026-04-08 16:03:56','256','周婉清','是',''),(11,'2026-04-08 08:14:50','1111','file/1775636025563.png','文化娱乐类','2026-04-08','123123','捱三顶','的撒发撒的','<p>阿是大叔大婶发生的</p>','2026-04-08 16:14:45','256','周婉清','是','是');
/*!40000 ALTER TABLE `huodongyuyue` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `lishihuodong`
--

DROP TABLE IF EXISTS `lishihuodong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `lishihuodong` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huodongmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `huodongleixing` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动类型',
  `huodongshijian` date DEFAULT NULL COMMENT '活动时间',
  `huodongdidian` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动地点',
  `hudonghuanjie` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '互动环节',
  `zhuyishixiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '注意事项',
  `huodongliucheng` longtext COLLATE utf8mb4_unicode_ci COMMENT '活动流程',
  `baomingshijian` datetime DEFAULT NULL COMMENT '报名时间',
  `yonghuming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='历史活动';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lishihuodong`
--

LOCK TABLES `lishihuodong` WRITE;
/*!40000 ALTER TABLE `lishihuodong` DISABLE KEYS */;
INSERT INTO `lishihuodong` VALUES (1,'2026-04-08 08:03:56','智能手机基础教学','file/lishihuodongTupian1.jpg,file/lishihuodongTupian2.jpg,file/lishihuodongTupian3.jpg','技能提升类','2026-04-08','长沙市岳麓区岳麓山','互动环节1','教授老人挂号、视频通话、查健康码等手机基础操作','时间：每周三9:30-11:00，地点：社区电脑室；限额15人需报名，一对一指导，发放简易操作手册，课后提供答疑','2026-04-08 16:03:56','491','蒋欣怡'),(2,'2026-04-08 08:03:56','经典戏曲展演','file/lishihuodongTupian2.jpg,file/lishihuodongTupian3.jpg,file/lishihuodongTupian4.jpg','文化娱乐类','2026-04-08','南宁市青秀区民族大道','互动环节2','邀请专业团队表演豫剧、京剧经典选段，适配老人审美偏好','时间：每半年1次14:00-16:00，地点：社区广场；免费参与，预留前排座位供行动不便老人使用，现场设饮水点','2026-04-08 16:03:56','769','夏浩然'),(3,'2026-04-08 08:03:56','老年情绪疏导沙龙','file/lishihuodongTupian3.jpg,file/lishihuodongTupian4.jpg,file/lishihuodongTupian5.jpg','健康关怀类','2026-04-08','福州市鼓楼区东街口','互动环节3','以座谈形式交流情绪调节、家庭关系处理技巧，提供心理疏导','时间：每月第二个周日10:00-11:30，地点：社区心理咨询室；限额12人需报名，全程保密，提供一对一辅导预约','2026-04-08 16:03:56','612','杨若菲'),(4,'2026-04-08 08:03:56','老年健身操排练','file/lishihuodongTupian4.jpg,file/lishihuodongTupian5.jpg,file/lishihuodongTupian6.jpg','体育健身类','2026-04-08','广州市天河区天河路385号','互动环节4','组织强度适中的健身操、广场舞排练，适配老年人体质','时间：每日6:30-7:30、18:30-19:30，地点：社区广场；自愿参与，配备专业领队，定期参与社区文艺汇演','2026-04-08 16:03:56','167','王浩宇'),(5,'2026-04-08 08:03:56','重阳祖孙手工会','file/lishihuodongTupian5.jpg,file/lishihuodongTupian6.jpg,file/lishihuodongTupian7.jpg','家庭互动类','2026-04-08','贵阳市云岩区中华中路','互动环节5','邀请老人与孙辈共同参与手工制作、趣味游戏，增进祖孙感情','时间：重阳节前10:00-11:30，地点：社区文化室；按家庭报名，每组2-3人，提供材料及零食，发放纪念礼品','2026-04-08 16:03:56','758','唐雨涵'),(6,'2026-04-08 08:03:56','秋冬慢性病防控讲座','file/lishihuodongTupian6.jpg,file/lishihuodongTupian7.jpg,file/lishihuodongTupian8.jpg','健康宣教类','2026-04-08','苏州市姑苏区平江路','互动环节6','邀请全科医生讲解老年慢性病秋冬养护及用药常识','时间：每周五9:00-10:30，地点：社区服务中心二楼；无需报名，60岁以上老人均可参与，现场提供养生手册及一对一咨询服务','2026-04-08 16:03:56','389','陈思远'),(7,'2026-04-08 08:03:56','简易手工编织班','file/lishihuodongTupian7.jpg,file/lishihuodongTupian8.jpg,file/lishihuodongTupian9.jpg','文化娱乐类','2026-04-08','拉萨市城关区北京路','互动环节7','教授老人编织围巾、收纳袋，丰富晚年生活并增进邻里互动','时间：每周二、四14:00-16:00，地点：社区文化室；限额20人需提前报名，材料由社区免费提供，成品可自行带走','2026-04-08 16:03:56','791','顾清颜'),(8,'2026-04-08 08:03:56','老年书法交流展','file/lishihuodongTupian8.jpg,file/lishihuodongTupian9.jpg,file/lishihuodongTupian10.jpg','文化展示类','2026-04-08','长春市朝阳区重庆路','互动环节8','展示社区老人书法作品，搭建交流平台，弘扬传统文化','时间：每年春秋季各1次，为期5天，地点：社区展厅；提前1个月征集作品，邀请专业老师点评，优秀作品可长期陈列','2026-04-08 16:03:56','589','韩雨桐'),(9,'2026-04-08 08:03:56','居家防跌倒安全培训','file/lishihuodongTupian9.jpg,file/lishihuodongTupian10.jpg,file/lishihuodongTupian11.jpg','公益科普类','2026-04-08','武汉市武昌区黄鹤楼附近','互动环节9','讲解老年人家居防跌倒、应急自救及防火防骗技巧','时间：每季度1次14:30-16:00，地点：社区多功能厅；可携家属参与，现场模拟演示，发放安全手册及应急小工具','2026-04-08 16:03:56','291','郑舒然'),(10,'2026-04-08 08:03:56','月度社区义诊','file/lishihuodongTupian10.jpg,file/lishihuodongTupian11.jpg,file/lishihuodongTupian12.jpg','便民服务类','2026-04-08','南京市玄武区中山陵附近','互动环节10','提供血压血糖检测、慢性病复诊及用药指导等基础诊疗服务','时间：每月最后一个周六8:30-11:30，地点：社区广场；无需预约，携带病历及用药清单即可，为行动不便老人提供上门预约登记','2026-04-08 16:03:56','256','周婉清'),(11,'2026-04-08 08:15:19','1111','file/1775636025563.png','文化娱乐类','2026-04-08','123123','捱三顶','的撒发撒的','<p>阿是大叔大婶发生的</p>','2026-04-08 16:14:45','256','周婉清');
/*!40000 ALTER TABLE `lishihuodong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `menu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `menujson` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '菜单',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='菜单';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
INSERT INTO `menu` VALUES (1,'2026-04-08 08:03:56','[{\"backMenu\":[{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"预约成功\"],\"appFrontIcon\":\"cuIcon-vipcard\",\"buttons\":[\"查看\"],\"classname\":\"huodongyuyue\",\"menu\":\"活动预约\",\"menuJump\":\"列表\",\"tableName\":\"huodongyuyue\"}],\"fontClass\":\"icon-common25\",\"menu\":\"活动报名管理\",\"unicode\":\"&#xee09;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"活动完成\"],\"appFrontIcon\":\"cuIcon-attentionfavor\",\"buttons\":[\"查看\",\"活动完成\"],\"classname\":\"yiyuyuehuodong\",\"menu\":\"已预约活动\",\"menuJump\":\"列表\",\"tableName\":\"yiyuyuehuodong\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"查看\"],\"classname\":\"lishihuodong\",\"menu\":\"历史活动\",\"menuJump\":\"列表\",\"tableName\":\"lishihuodong\"}],\"fontClass\":\"icon-common49\",\"menu\":\"我的活动\",\"unicode\":\"&#xef79;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-vipcard\",\"buttons\":[\"预约\"],\"classname\":\"shequhuodong\",\"fontClass\":\"icon-common17\",\"menu\":\"社区活动\",\"menuJump\":\"列表\",\"tableName\":\"shequhuodong\",\"unicode\":\"&#xedfe;\"}],\"fontClass\":\"icon-common17\",\"menu\":\"社区活动管理\",\"unicode\":\"&#xedfe;\"}],\"hasBackLogin\":\"否\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"是\",\"hasFrontRegister\":\"是\",\"pathName\":\"yonghu\",\"roleName\":\"用户\",\"tableName\":\"yonghu\"},{\"backMenu\":[{\"child\":[{\"allButtons\":[\"菜单管理\"],\"appFrontIcon\":\"cuIcon-list\",\"buttons\":[\"菜单管理\"],\"classname\":\"menu\",\"menu\":\"菜单\",\"menuJump\":\"列表\",\"tableName\":\"menu\"}],\"fontClass\":\"icon-common27\",\"menu\":\"菜单管理\",\"unicode\":\"&#xee2c;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"预约成功\"],\"appFrontIcon\":\"cuIcon-vipcard\",\"buttons\":[\"查看\",\"修改\",\"删除\",\"审核\",\"预约成功\"],\"classname\":\"huodongyuyue\",\"menu\":\"活动预约\",\"menuJump\":\"列表\",\"tableName\":\"huodongyuyue\"}],\"fontClass\":\"icon-common25\",\"menu\":\"活动报名管理\",\"unicode\":\"&#xee09;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"导出\"],\"appFrontIcon\":\"cuIcon-qrcode\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"导出\"],\"classname\":\"yonghu\",\"menu\":\"用户\",\"menuJump\":\"列表\",\"tableName\":\"yonghu\"}],\"fontClass\":\"icon-user4\",\"menu\":\"用户管理\",\"unicode\":\"&#xef9a;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-pic\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"users\",\"menu\":\"管理员\",\"menuJump\":\"列表\",\"tableName\":\"users\"}],\"fontClass\":\"icon-user3\",\"menu\":\"管理员管理\",\"unicode\":\"&#xef99;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-circle\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"huodongleixing\",\"menu\":\"活动类型\",\"menuJump\":\"列表\",\"tableName\":\"huodongleixing\"}],\"fontClass\":\"icon-common18\",\"menu\":\"活动类型管理\",\"unicode\":\"&#xedff;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"预约\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"shequhuodong\",\"menu\":\"社区活动\",\"menuJump\":\"列表\",\"tableName\":\"shequhuodong\"}],\"fontClass\":\"icon-common16\",\"menu\":\"社区活动管理\",\"unicode\":\"&#xedfd;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-circle\",\"buttons\":[\"查看\",\"删除\"],\"classname\":\"syslog\",\"menu\":\"操作日志\",\"menuJump\":\"列表\",\"tableName\":\"syslog\"}],\"fontClass\":\"icon-common5\",\"menu\":\"操作日志管理\",\"unicode\":\"&#xedae;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"活动完成\"],\"appFrontIcon\":\"cuIcon-attentionfavor\",\"buttons\":[\"查看\",\"修改\",\"删除\",\"活动完成\"],\"classname\":\"yiyuyuehuodong\",\"menu\":\"已预约活动\",\"menuJump\":\"列表\",\"tableName\":\"yiyuyuehuodong\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"查看\",\"修改\",\"删除\"],\"classname\":\"lishihuodong\",\"menu\":\"历史活动\",\"menuJump\":\"列表\",\"tableName\":\"lishihuodong\"}],\"fontClass\":\"icon-common49\",\"menu\":\"我的活动\",\"unicode\":\"&#xef79;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-vipcard\",\"buttons\":[\"预约\"],\"classname\":\"shequhuodong\",\"fontClass\":\"icon-common17\",\"menu\":\"社区活动\",\"menuJump\":\"列表\",\"tableName\":\"shequhuodong\",\"unicode\":\"&#xedfe;\"}],\"fontClass\":\"icon-common17\",\"menu\":\"社区活动管理\",\"unicode\":\"&#xedfe;\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"pathName\":\"users\",\"roleName\":\"管理员\",\"tableName\":\"users\"}]');
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shequhuodong`
--

DROP TABLE IF EXISTS `shequhuodong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `shequhuodong` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huodongmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `huodongleixing` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动类型',
  `huodongshijian` date DEFAULT NULL COMMENT '活动时间',
  `reversetime` datetime DEFAULT NULL COMMENT '结束时间',
  `huodongdidian` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动地点',
  `hudonghuanjie` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '互动环节',
  `zhuyishixiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '注意事项',
  `huodongliucheng` longtext COLLATE utf8mb4_unicode_ci COMMENT '活动流程',
  `huodongzhuangtai` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区活动';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shequhuodong`
--

LOCK TABLES `shequhuodong` WRITE;
/*!40000 ALTER TABLE `shequhuodong` DISABLE KEYS */;
INSERT INTO `shequhuodong` VALUES (1,'2026-04-08 08:03:56','智能手机基础教学','file/shequhuodongTupian1.jpg,file/shequhuodongTupian2.jpg,file/shequhuodongTupian3.jpg','技能提升类','2026-04-08','2026-04-09 00:00:00','长沙市岳麓区岳麓山','互动环节1','教授老人挂号、视频通话、查健康码等手机基础操作','时间：每周三9:30-11:00，地点：社区电脑室；限额15人需报名，一对一指导，发放简易操作手册，课后提供答疑','报名中'),(2,'2026-04-08 08:03:56','经典戏曲展演','file/shequhuodongTupian2.jpg,file/shequhuodongTupian3.jpg,file/shequhuodongTupian4.jpg','文化娱乐类','2026-04-08','2026-04-09 00:00:00','南宁市青秀区民族大道','互动环节2','邀请专业团队表演豫剧、京剧经典选段，适配老人审美偏好','时间：每半年1次14:00-16:00，地点：社区广场；免费参与，预留前排座位供行动不便老人使用，现场设饮水点','报名中'),(3,'2026-04-08 08:03:56','老年情绪疏导沙龙','file/shequhuodongTupian3.jpg,file/shequhuodongTupian4.jpg,file/shequhuodongTupian5.jpg','健康关怀类','2026-04-08','2026-04-09 00:00:00','福州市鼓楼区东街口','互动环节3','以座谈形式交流情绪调节、家庭关系处理技巧，提供心理疏导','时间：每月第二个周日10:00-11:30，地点：社区心理咨询室；限额12人需报名，全程保密，提供一对一辅导预约','报名中'),(4,'2026-04-08 08:03:56','老年健身操排练','file/shequhuodongTupian4.jpg,file/shequhuodongTupian5.jpg,file/shequhuodongTupian6.jpg','体育健身类','2026-04-08','2026-04-09 00:00:00','广州市天河区天河路385号','互动环节4','组织强度适中的健身操、广场舞排练，适配老年人体质','时间：每日6:30-7:30、18:30-19:30，地点：社区广场；自愿参与，配备专业领队，定期参与社区文艺汇演','报名中'),(5,'2026-04-08 08:03:56','重阳祖孙手工会','file/shequhuodongTupian5.jpg,file/shequhuodongTupian6.jpg,file/shequhuodongTupian7.jpg','家庭互动类','2026-04-08','2026-04-09 00:00:00','贵阳市云岩区中华中路','互动环节5','邀请老人与孙辈共同参与手工制作、趣味游戏，增进祖孙感情','时间：重阳节前10:00-11:30，地点：社区文化室；按家庭报名，每组2-3人，提供材料及零食，发放纪念礼品','报名中'),(6,'2026-04-08 08:03:56','秋冬慢性病防控讲座','file/shequhuodongTupian6.jpg,file/shequhuodongTupian7.jpg,file/shequhuodongTupian8.jpg','健康宣教类','2026-04-08','2026-04-09 00:00:00','苏州市姑苏区平江路','互动环节6','邀请全科医生讲解老年慢性病秋冬养护及用药常识','时间：每周五9:00-10:30，地点：社区服务中心二楼；无需报名，60岁以上老人均可参与，现场提供养生手册及一对一咨询服务','报名中'),(7,'2026-04-08 08:03:56','简易手工编织班','file/shequhuodongTupian7.jpg,file/shequhuodongTupian8.jpg,file/shequhuodongTupian9.jpg','文化娱乐类','2026-04-08','2026-04-09 00:00:00','拉萨市城关区北京路','互动环节7','教授老人编织围巾、收纳袋，丰富晚年生活并增进邻里互动','时间：每周二、四14:00-16:00，地点：社区文化室；限额20人需提前报名，材料由社区免费提供，成品可自行带走','报名中'),(8,'2026-04-08 08:03:56','老年书法交流展','file/shequhuodongTupian8.jpg,file/shequhuodongTupian9.jpg,file/shequhuodongTupian10.jpg','文化展示类','2026-04-08','2026-04-09 00:00:00','长春市朝阳区重庆路','互动环节8','展示社区老人书法作品，搭建交流平台，弘扬传统文化','时间：每年春秋季各1次，为期5天，地点：社区展厅；提前1个月征集作品，邀请专业老师点评，优秀作品可长期陈列','报名中'),(9,'2026-04-08 08:03:56','居家防跌倒安全培训','file/shequhuodongTupian9.jpg,file/shequhuodongTupian10.jpg,file/shequhuodongTupian11.jpg','公益科普类','2026-04-08','2026-04-09 00:00:00','武汉市武昌区黄鹤楼附近','互动环节9','讲解老年人家居防跌倒、应急自救及防火防骗技巧','时间：每季度1次14:30-16:00，地点：社区多功能厅；可携家属参与，现场模拟演示，发放安全手册及应急小工具','报名中'),(10,'2026-04-08 08:03:56','月度社区义诊','file/shequhuodongTupian10.jpg,file/shequhuodongTupian11.jpg,file/shequhuodongTupian12.jpg','便民服务类','2026-04-08','2026-04-09 00:00:00','南京市玄武区中山陵附近','互动环节10','提供血压血糖检测、慢性病复诊及用药指导等基础诊疗服务','时间：每月最后一个周六8:30-11:30，地点：社区广场；无需预约，携带病历及用药清单即可，为行动不便老人提供上门预约登记','报名中'),(11,'2026-04-08 08:13:57','1111','file/1775636025563.png','文化娱乐类','2026-04-08','2026-04-09 00:00:00','123123','捱三顶','的撒发撒的','<p>阿是大叔大婶发生的</p>','报名中');
/*!40000 ALTER TABLE `shequhuodong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `syslog`
--

DROP TABLE IF EXISTS `syslog`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `syslog` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `operation` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户操作',
  `method` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '请求方法',
  `params` longtext COLLATE utf8mb4_unicode_ci COMMENT '请求参数',
  `time` bigint(20) DEFAULT NULL COMMENT '请求时长(毫秒)',
  `ip` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'ip地址',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='操作日志';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `syslog`
--

LOCK TABLES `syslog` WRITE;
/*!40000 ALTER TABLE `syslog` DISABLE KEYS */;
/*!40000 ALTER TABLE `syslog` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `token`
--

DROP TABLE IF EXISTS `token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `token` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `username` varchar(100) NOT NULL COMMENT '用户名',
  `tablename` varchar(100) DEFAULT NULL COMMENT '表名',
  `role` varchar(100) DEFAULT NULL COMMENT '角色',
  `token` varchar(500) NOT NULL COMMENT '密码',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '新增时间',
  `expiratedtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '过期时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8 COMMENT='token表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `token`
--

LOCK TABLES `token` WRITE;
/*!40000 ALTER TABLE `token` DISABLE KEYS */;
INSERT INTO `token` VALUES (1,1,'admin','users','管理员','oj8r9ygbuycpfj438lcoikku0ekn8t8e','2026-04-08 08:13:15','2026-04-08 09:13:15'),(2,60,'256','yonghu','用户','3f2dkuyfpwipydr1wvhdcjjry0lz2zlk','2026-04-08 08:14:31','2026-04-08 09:14:31');
/*!40000 ALTER TABLE `token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `password` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `role` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '管理员' COMMENT '角色',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2026-04-08 08:03:56','admin','admin','管理员');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yiyuyuehuodong`
--

DROP TABLE IF EXISTS `yiyuyuehuodong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yiyuyuehuodong` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huodongmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `huodongleixing` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动类型',
  `huodongshijian` date DEFAULT NULL COMMENT '活动时间',
  `huodongdidian` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '活动地点',
  `hudonghuanjie` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '互动环节',
  `zhuyishixiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '注意事项',
  `huodongliucheng` longtext COLLATE utf8mb4_unicode_ci COMMENT '活动流程',
  `baomingshijian` datetime DEFAULT NULL COMMENT '报名时间',
  `yonghuming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='已预约活动';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yiyuyuehuodong`
--

LOCK TABLES `yiyuyuehuodong` WRITE;
/*!40000 ALTER TABLE `yiyuyuehuodong` DISABLE KEYS */;
INSERT INTO `yiyuyuehuodong` VALUES (1,'2026-04-08 08:03:56','智能手机基础教学','file/yiyuyuehuodongTupian1.jpg,file/yiyuyuehuodongTupian2.jpg,file/yiyuyuehuodongTupian3.jpg','技能提升类','2026-04-08','长沙市岳麓区岳麓山','互动环节1','教授老人挂号、视频通话、查健康码等手机基础操作','时间：每周三9:30-11:00，地点：社区电脑室；限额15人需报名，一对一指导，发放简易操作手册，课后提供答疑','2026-04-08 16:03:56','491','蒋欣怡'),(2,'2026-04-08 08:03:56','经典戏曲展演','file/yiyuyuehuodongTupian2.jpg,file/yiyuyuehuodongTupian3.jpg,file/yiyuyuehuodongTupian4.jpg','文化娱乐类','2026-04-08','南宁市青秀区民族大道','互动环节2','邀请专业团队表演豫剧、京剧经典选段，适配老人审美偏好','时间：每半年1次14:00-16:00，地点：社区广场；免费参与，预留前排座位供行动不便老人使用，现场设饮水点','2026-04-08 16:03:56','769','夏浩然'),(3,'2026-04-08 08:03:56','老年情绪疏导沙龙','file/yiyuyuehuodongTupian3.jpg,file/yiyuyuehuodongTupian4.jpg,file/yiyuyuehuodongTupian5.jpg','健康关怀类','2026-04-08','福州市鼓楼区东街口','互动环节3','以座谈形式交流情绪调节、家庭关系处理技巧，提供心理疏导','时间：每月第二个周日10:00-11:30，地点：社区心理咨询室；限额12人需报名，全程保密，提供一对一辅导预约','2026-04-08 16:03:56','612','杨若菲'),(4,'2026-04-08 08:03:56','老年健身操排练','file/yiyuyuehuodongTupian4.jpg,file/yiyuyuehuodongTupian5.jpg,file/yiyuyuehuodongTupian6.jpg','体育健身类','2026-04-08','广州市天河区天河路385号','互动环节4','组织强度适中的健身操、广场舞排练，适配老年人体质','时间：每日6:30-7:30、18:30-19:30，地点：社区广场；自愿参与，配备专业领队，定期参与社区文艺汇演','2026-04-08 16:03:56','167','王浩宇'),(5,'2026-04-08 08:03:56','重阳祖孙手工会','file/yiyuyuehuodongTupian5.jpg,file/yiyuyuehuodongTupian6.jpg,file/yiyuyuehuodongTupian7.jpg','家庭互动类','2026-04-08','贵阳市云岩区中华中路','互动环节5','邀请老人与孙辈共同参与手工制作、趣味游戏，增进祖孙感情','时间：重阳节前10:00-11:30，地点：社区文化室；按家庭报名，每组2-3人，提供材料及零食，发放纪念礼品','2026-04-08 16:03:56','758','唐雨涵'),(6,'2026-04-08 08:03:56','秋冬慢性病防控讲座','file/yiyuyuehuodongTupian6.jpg,file/yiyuyuehuodongTupian7.jpg,file/yiyuyuehuodongTupian8.jpg','健康宣教类','2026-04-08','苏州市姑苏区平江路','互动环节6','邀请全科医生讲解老年慢性病秋冬养护及用药常识','时间：每周五9:00-10:30，地点：社区服务中心二楼；无需报名，60岁以上老人均可参与，现场提供养生手册及一对一咨询服务','2026-04-08 16:03:56','389','陈思远'),(7,'2026-04-08 08:03:56','简易手工编织班','file/yiyuyuehuodongTupian7.jpg,file/yiyuyuehuodongTupian8.jpg,file/yiyuyuehuodongTupian9.jpg','文化娱乐类','2026-04-08','拉萨市城关区北京路','互动环节7','教授老人编织围巾、收纳袋，丰富晚年生活并增进邻里互动','时间：每周二、四14:00-16:00，地点：社区文化室；限额20人需提前报名，材料由社区免费提供，成品可自行带走','2026-04-08 16:03:56','791','顾清颜'),(8,'2026-04-08 08:03:56','老年书法交流展','file/yiyuyuehuodongTupian8.jpg,file/yiyuyuehuodongTupian9.jpg,file/yiyuyuehuodongTupian10.jpg','文化展示类','2026-04-08','长春市朝阳区重庆路','互动环节8','展示社区老人书法作品，搭建交流平台，弘扬传统文化','时间：每年春秋季各1次，为期5天，地点：社区展厅；提前1个月征集作品，邀请专业老师点评，优秀作品可长期陈列','2026-04-08 16:03:56','589','韩雨桐'),(9,'2026-04-08 08:03:56','居家防跌倒安全培训','file/yiyuyuehuodongTupian9.jpg,file/yiyuyuehuodongTupian10.jpg,file/yiyuyuehuodongTupian11.jpg','公益科普类','2026-04-08','武汉市武昌区黄鹤楼附近','互动环节9','讲解老年人家居防跌倒、应急自救及防火防骗技巧','时间：每季度1次14:30-16:00，地点：社区多功能厅；可携家属参与，现场模拟演示，发放安全手册及应急小工具','2026-04-08 16:03:56','291','郑舒然'),(10,'2026-04-08 08:03:56','月度社区义诊','file/yiyuyuehuodongTupian10.jpg,file/yiyuyuehuodongTupian11.jpg,file/yiyuyuehuodongTupian12.jpg','便民服务类','2026-04-08','南京市玄武区中山陵附近','互动环节10','提供血压血糖检测、慢性病复诊及用药指导等基础诊疗服务','时间：每月最后一个周六8:30-11:30，地点：社区广场；无需预约，携带病历及用药清单即可，为行动不便老人提供上门预约登记','2026-04-08 16:03:56','256','周婉清'),(11,'2026-04-08 08:15:10','1111','file/1775636025563.png','文化娱乐类','2026-04-08','123123','捱三顶','的撒发撒的','<p>阿是大叔大婶发生的</p>','2026-04-08 16:14:45','256','周婉清');
/*!40000 ALTER TABLE `yiyuyuehuodong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yonghu`
--

DROP TABLE IF EXISTS `yonghu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yonghu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yonghuming` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `mima` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `xingming` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '姓名',
  `xingbie` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '性别',
  `touxiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `nianling` int(11) DEFAULT NULL COMMENT '年龄',
  `shoujihao` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号',
  PRIMARY KEY (`id`),
  UNIQUE KEY `yonghuming` (`yonghuming`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yonghu`
--

LOCK TABLES `yonghu` WRITE;
/*!40000 ALTER TABLE `yonghu` DISABLE KEYS */;
INSERT INTO `yonghu` VALUES (51,'2026-04-08 08:03:56','491','123456','蒋欣怡','女','file/yonghuTouxiang1.jpg',24,'13755667788'),(52,'2026-04-08 08:03:56','769','123456','夏浩然','男','file/yonghuTouxiang2.jpg',46,'13911223344'),(53,'2026-04-08 08:03:56','612','123456','杨若菲','女','file/yonghuTouxiang3.jpg',23,'13833445566'),(54,'2026-04-08 08:03:56','167','123456','王浩宇','男','file/yonghuTouxiang4.jpg',48,'13711223344'),(55,'2026-04-08 08:03:56','758','123456','唐雨涵','女','file/yonghuTouxiang5.jpg',33,'13787654321'),(56,'2026-04-08 08:03:56','389','123456','陈思远','男','file/yonghuTouxiang6.jpg',38,'13812345678'),(57,'2026-04-08 08:03:56','791','123456','顾清颜','女','file/yonghuTouxiang7.jpg',20,'13655667788'),(58,'2026-04-08 08:03:56','589','123456','韩雨桐','女','file/yonghuTouxiang8.jpg',45,'13722334455'),(59,'2026-04-08 08:03:56','291','123456','郑舒然','女','file/yonghuTouxiang9.jpg',25,'15855667788'),(60,'2026-04-08 08:03:56','256','123456','周婉清','女','file/yonghuTouxiang10.jpg',55,'13422334455');
/*!40000 ALTER TABLE `yonghu` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-08 16:35:37
