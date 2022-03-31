-- MySQL dump 10.13  Distrib 8.0.25, for Linux (x86_64)
--
-- Host: localhost    Database: gamezone
-- ------------------------------------------------------
-- Server version	8.0.26-0ubuntu0.20.04.2

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `accessories`
--

DROP TABLE IF EXISTS `accessories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `accessories` (
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int DEFAULT NULL,
  `accessoryid` int NOT NULL AUTO_INCREMENT,
  `accessoryname` varchar(45) DEFAULT NULL,
  `description` varchar(100) DEFAULT NULL,
  `price` int DEFAULT NULL,
  `picture` varchar(100) DEFAULT NULL,
  `stock` int DEFAULT NULL,
  `rented` int DEFAULT NULL,
  `rentamt` int DEFAULT NULL,
  `offer` int DEFAULT NULL,
  PRIMARY KEY (`accessoryid`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `accessories`
--

LOCK TABLES `accessories` WRITE;
/*!40000 ALTER TABLE `accessories` DISABLE KEYS */;
INSERT INTO `accessories` VALUES (4,11,3,'Controller One','Controller One',2000,'Controller One.jpg',10,0,200,10),(4,12,4,'Controller Two','Controller Two',2000,'Controller2.jpg',10,0,200,30),(4,6,5,'Controller Three','Controller Three',2000,'Controller4.jpg',10,0,200,40),(5,7,6,'Controller Four','Controller Four',2000,'Controller3.jpg',10,0,400,40),(4,6,7,'Controller Five','Controller Five',2000,'controller5.jpg',10,0,300,70),(4,6,8,'Controller Six','Controller Six',2000,'Controller7.jpg',10,0,200,10),(5,8,9,'Controller 6','Controller 6',500,'controller1xbox.jpg',5,3,50,450),(5,8,10,'Controller 6','Controller 6',500,'controller2xbox.jpg',5,3,50,450),(5,8,11,'Controller 6','Controller 6',500,'nithodrivepro.webp',5,3,50,450),(5,8,12,'Controller 7','Controller 7',500,'nithodrivepro.webp',5,3,50,450);
/*!40000 ALTER TABLE `accessories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `accessoriespicture`
--

DROP TABLE IF EXISTS `accessoriespicture`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `accessoriespicture` (
  `imageid` int NOT NULL AUTO_INCREMENT,
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int DEFAULT NULL,
  `accessoryid` int DEFAULT NULL,
  `image` text,
  PRIMARY KEY (`imageid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `accessoriespicture`
--

LOCK TABLES `accessoriespicture` WRITE;
/*!40000 ALTER TABLE `accessoriespicture` DISABLE KEYS */;
/*!40000 ALTER TABLE `accessoriespicture` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `administrator`
--

DROP TABLE IF EXISTS `administrator`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `administrator` (
  `emailid` varchar(100) NOT NULL,
  `adminname` varchar(45) DEFAULT NULL,
  `password` varchar(45) DEFAULT NULL,
  `picture` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`emailid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `administrator`
--

LOCK TABLES `administrator` WRITE;
/*!40000 ALTER TABLE `administrator` DISABLE KEYS */;
INSERT INTO `administrator` VALUES ('pp@gmail.com','Harry','12345','2.jpg'),('ss@gmail.com','Peter','12345','1.jpg');
/*!40000 ALTER TABLE `administrator` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `categoryid` int NOT NULL AUTO_INCREMENT,
  `categoryname` text,
  `description` text,
  `icon` text,
  `ad` text,
  `adstatus` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`categoryid`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (4,'Sony PlayStation','Sony PlayStation','playstation1.jpg','slider1.jpeg','Activate'),(5,'Microsoft X Box','Microsoft X Box','Xbox.jpg','slider.jpg','Activate');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `consolepicture`
--

DROP TABLE IF EXISTS `consolepicture`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `consolepicture` (
  `imageid` int NOT NULL AUTO_INCREMENT,
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int DEFAULT NULL,
  `picture` text,
  PRIMARY KEY (`imageid`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `consolepicture`
--

LOCK TABLES `consolepicture` WRITE;
/*!40000 ALTER TABLE `consolepicture` DISABLE KEYS */;
INSERT INTO `consolepicture` VALUES (14,4,5,'pmwc4.jpg'),(15,4,5,'pmwc3.jpg'),(16,4,5,'pmwc2.jpg'),(17,4,5,'pmwc1.jpg');
/*!40000 ALTER TABLE `consolepicture` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `documents`
--

DROP TABLE IF EXISTS `documents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documents` (
  `id` int NOT NULL AUTO_INCREMENT,
  `documents` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documents`
--

LOCK TABLES `documents` WRITE;
/*!40000 ALTER TABLE `documents` DISABLE KEYS */;
INSERT INTO `documents` VALUES (2,'<h4>Following Document will be required for Consoles</h4><ul><li>Local Address Proof Id(Original)</li><li>Any Govt. Id(Original)</li><li>Post Dated Cheque equivalent to Product if Product costing more than INR 15000 or Nominal Cash deposit will be provided if in case Cheque not available.</li><li>For Games and Controllers no documents required only Security deposit applicable.</li></ul>');
/*!40000 ALTER TABLE `documents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `gamepicture`
--

DROP TABLE IF EXISTS `gamepicture`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `gamepicture` (
  `imageid` int NOT NULL AUTO_INCREMENT,
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int DEFAULT NULL,
  `gameid` int DEFAULT NULL,
  `picture` text,
  PRIMARY KEY (`imageid`)
) ENGINE=InnoDB AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gamepicture`
--

LOCK TABLES `gamepicture` WRITE;
/*!40000 ALTER TABLE `gamepicture` DISABLE KEYS */;
INSERT INTO `gamepicture` VALUES (1,5,10,16,'assassion creed.jpg'),(2,4,6,3,'uncharted2.jpg'),(3,5,10,16,'assassion creed1.jpg'),(4,5,10,16,'download.jpg'),(5,5,17,14,'spiderman miles morales1.webp'),(6,5,17,14,'spi2.jpg'),(7,4,12,13,'fifa221.jpg'),(8,4,9,17,'fifa221.jpg'),(9,5,17,11,'fifa221.jpg'),(10,4,12,15,'spiderman miles morales1.webp'),(11,4,5,5,'download (1).jpg'),(12,4,5,5,'download (2).jpg'),(13,5,16,9,'gta5.jpg'),(14,4,5,5,'batman1.jpg'),(15,4,6,3,'uncharted1.jpg'),(16,4,6,3,'uncharted2.jpg'),(17,4,6,3,'uncharted3.jpg'),(18,4,6,3,'uncharted4.jpg'),(19,4,5,5,'batman1.jpg'),(20,4,5,5,'batman2.jpg'),(21,4,5,5,'batman3.jpg'),(22,4,5,5,'batman4.jpg'),(23,4,6,4,'gow1.jpg'),(24,4,6,4,'gow2.jpg'),(25,4,6,4,'gow3.jpg'),(26,4,6,4,'gow4.jpg'),(27,4,5,6,'tlof.jpg'),(28,4,5,6,'tlof2.jpg'),(29,4,5,6,'tlou.jpg'),(30,4,5,6,'tlou4.jpg'),(31,5,7,7,'m3e1.jpg'),(32,5,7,7,'m3e2.jpg'),(33,5,7,7,'m3e3.jpg'),(34,5,7,7,'m3e4.jpg'),(35,5,7,8,'mw1.jpg'),(36,5,7,8,'mw2.jpg'),(37,5,7,8,'mw3.jpg'),(38,5,7,8,'mw4.jpg');
/*!40000 ALTER TABLE `gamepicture` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `games`
--

DROP TABLE IF EXISTS `games`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `games` (
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int DEFAULT NULL,
  `gameid` int NOT NULL AUTO_INCREMENT,
  `gamename` varchar(45) DEFAULT NULL,
  `description` varchar(45) DEFAULT NULL,
  `price` int DEFAULT NULL,
  `picture` varchar(100) DEFAULT NULL,
  `stock` int DEFAULT NULL,
  `rented` int DEFAULT NULL,
  `rentamt` int DEFAULT NULL,
  `offer` int DEFAULT NULL,
  `slotsavailable` text,
  `slotsbooked` text,
  `bookingdate` date DEFAULT NULL,
  PRIMARY KEY (`gameid`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `games`
--

LOCK TABLES `games` WRITE;
/*!40000 ALTER TABLE `games` DISABLE KEYS */;
INSERT INTO `games` VALUES (4,6,3,'Uncharted','Uncharted',3000,'ps3.jpg',10,0,150,10,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(4,6,4,'God of War','God Of War',3000,'ps6.jpg',10,0,100,50,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(4,5,5,'BATMAN:Arkhem City','BATMAN:Arkhem City',2600,'ps31.jpg',10,0,200,50,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(5,5,6,'The Last of Us','The Last of Us',2800,'ps34.jpg',10,0,130,30,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(5,7,7,'MASS3:Effect','MASS3:Effect',300,'ps35.jpg',10,0,170,90,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(5,7,8,'Most Wanted','Most Wanted',2300,'ps36.jpg',60,0,230,50,'[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL,NULL),(4,5,9,'test','test',1200,'CALL OF DUTY.jpg',10,5,60,35,'','[\"10AM - 11AM\",\"04PM - 05PM\",\"12PM - 01PM\",\"05PM - 06PM\"]',NULL),(4,5,10,'Test_Play','Test_Play',1000,'BATMAN.PNG',10,10,65,30,'[\"10AM - 11AM\",\"12PM - 01PM\",\"04PM - 05PM\",\"01PM - 02PM\"]',NULL,NULL);
/*!40000 ALTER TABLE `games` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `new_table`
--

DROP TABLE IF EXISTS `new_table`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `new_table` (
  `phone` varchar(10) NOT NULL,
  `otp` varchar(4) DEFAULT NULL,
  PRIMARY KEY (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `new_table`
--

LOCK TABLES `new_table` WRITE;
/*!40000 ALTER TABLE `new_table` DISABLE KEYS */;
/*!40000 ALTER TABLE `new_table` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subcategory`
--

DROP TABLE IF EXISTS `subcategory`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcategory` (
  `categoryid` int DEFAULT NULL,
  `subcategoryid` int NOT NULL AUTO_INCREMENT,
  `subcategoryname` varchar(45) DEFAULT NULL,
  `description` varchar(45) DEFAULT NULL,
  `price` int DEFAULT NULL,
  `picture` varchar(100) DEFAULT NULL,
  `ad` varchar(100) DEFAULT NULL,
  `adstatus` varchar(45) DEFAULT NULL,
  `stock` int DEFAULT NULL,
  `rented` int DEFAULT NULL,
  `rentamt` int DEFAULT NULL,
  `offer` int DEFAULT NULL,
  PRIMARY KEY (`subcategoryid`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='			';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcategory`
--

LOCK TABLES `subcategory` WRITE;
/*!40000 ALTER TABLE `subcategory` DISABLE KEYS */;
INSERT INTO `subcategory` VALUES (4,5,'Play Station Move with Camera','Play Station Move with Camera',450000,'playstation1.jpg','ps4ad.jpg','Activate',10,0,450,400),(4,6,'Sony PS3 Console On Rent','Sony PS3 Console On Rent',23000,'sonyps3.jpg','xboxad.jpg','Activate',10,0,300,200),(5,7,'XBox 360 - 1 Controller 1 Game','XBox 360 - 1 Controller 1 Game',23000,'Xbox.jpg','xboxad.jpg','Activate',10,10,650,500),(5,8,'XBox 360  with Kinect','XBox 360  with Kinect',20000,'Xbox360k.jpg','xboxad.jpg','Activate',10,0,300,250),(4,9,'PS4 With Spiderman Bundle','PS4 With Spiderman Bundle',24000,'Ps4withspider.jpg','ps4ad.jpg','Activate',10,0,400,300),(5,10,'XBox Console','XBox Console',23000,'fifa.jpg','xboxad.jpg','Activate',10,10,300,240),(4,11,'Sony PlayStation 3','Sony PlayStation 3',15000,'sonyps3.jpg','ad6.jpg','Activate',10,0,150,100),(4,12,'Sony Play Station 5','Sony Play Station 5',600000,'sonyps5stl.jpg','sonyps5stl.jpg','Activate',10,4,650,480),(5,13,'Xbox series x series','Xbox series x series',560000,'xbox series x.jpg','xbox series x.jpg','Activate',23,0,400,290),(5,14,'Xbox series s series','Xbox series s series',234000,'xbox series s.jpg','xbox series s.jpg','Activate',23,4,1800,1500),(5,16,' Xenon Xbox 360 E (2013)',' Xenon Xbox 360 E (2013)',34444,'xbox 360e.jpg','xbox 360e.jpg','Activate',555,3,566,450),(5,17,'Xbox 360 S (2010)','Xbox 360 S (2010)',3456,'xbox 360.jpg','xbox 360.jpg','Activate',67,6,67,40);
/*!40000 ALTER TABLE `subcategory` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `terms`
--

DROP TABLE IF EXISTS `terms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `terms` (
  `termsid` int NOT NULL AUTO_INCREMENT,
  `conditioned` text,
  PRIMARY KEY (`termsid`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `terms`
--

LOCK TABLES `terms` WRITE;
/*!40000 ALTER TABLE `terms` DISABLE KEYS */;
INSERT INTO `terms` VALUES (1,'<h4>Gaming Consoles Terms</h4><ul><li>Refundable deposit in terms of cash or Security cheque would be valid. Two ID proof copy would be required for rentee.</li><li>The Rentee shall use the Gaming Consoles at his/her own risk and agrees that we will not accept any responsibility or be held accountable for any loss, damage incurred.</li><li>The Item should be returned on time as specified otherwise it will incurred next day rental charges.</li><li>User must be present when product delivered to cross check the product workable and it should be returned in the same condition.</li></ul><h4>Game Terms</h4><ul><li>In case of Games found with many scratches or any other damages to the games, will deduct the amount from Security Deposit and then returned</li></ul><p><br></p><p><strong>Note:</strong>&nbsp;5000 Refundable Deposit + Local Address Proof Id Copy + Any Govt ID Copy.</p><p><strong>Note:</strong>&nbsp;Min. 2 days Order for Individual purpose required.</p><p><strong>Note: </strong>Timings for Product Delivery and Pickup will be between 12PM to 7PM.</p>');
/*!40000 ALTER TABLE `terms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userAddresses`
--

DROP TABLE IF EXISTS `userAddresses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userAddresses` (
  `addressId` int NOT NULL AUTO_INCREMENT,
  `phone` varchar(10) DEFAULT NULL,
  `addressOne` text,
  `addressTwo` text,
  `state` varchar(45) DEFAULT NULL,
  `city` varchar(45) DEFAULT NULL,
  `zipcode` int DEFAULT NULL,
  `isDefault` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`addressId`)
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userAddresses`
--

LOCK TABLES `userAddresses` WRITE;
/*!40000 ALTER TABLE `userAddresses` DISABLE KEYS */;
INSERT INTO `userAddresses` VALUES (4,'7803916400','Bhind','Bhind','Madhya Pradesh','Gwalior',474001,0),(7,'7803916400','EL-113','DD Nagar','Madhya Pradesh','Gwalior',474001,1),(24,'8085322009','EL-113','DD Nagar','Madhya Pradesh','Gwalior',474001,0);
/*!40000 ALTER TABLE `userAddresses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userCart`
--

DROP TABLE IF EXISTS `userCart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userCart` (
  `cartId` varchar(10) NOT NULL,
  `phone` varchar(10) DEFAULT NULL,
  `items` text,
  PRIMARY KEY (`cartId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userCart`
--

LOCK TABLES `userCart` WRITE;
/*!40000 ALTER TABLE `userCart` DISABLE KEYS */;
INSERT INTO `userCart` VALUES ('7803916400','7803916400','[{\"cart_item_id\":\"XBox 360  with Kinect - on rent\",\"cart_quantity\":1,\"duration\":1,\"time\":\"day\",\"start_date\":\"2022-03-27\",\"end_date\":\"2022-03-28\",\"product\":{\"categoryid\":5,\"subcategoryid\":8,\"subcategoryname\":\"XBox 360  with Kinect\",\"description\":\"XBox 360  with Kinect\",\"price\":20000,\"picture\":\"Xbox360k.jpg\",\"ad\":\"xboxad.jpg\",\"adstatus\":\"Activate\",\"stock\":10,\"rented\":0,\"rentamt\":300,\"offer\":250}},{\"cart_item_id\":\"PS4 With Spiderman Bundle - on rent\",\"cart_quantity\":1,\"duration\":1,\"time\":\"day\",\"start_date\":\"2022-03-27\",\"end_date\":\"2022-03-28\",\"product\":{\"categoryid\":4,\"subcategoryid\":9,\"subcategoryname\":\"PS4 With Spiderman Bundle\",\"description\":\"PS4 With Spiderman Bundle\",\"price\":24000,\"picture\":\"Ps4withspider.jpg\",\"ad\":\"ps4ad.jpg\",\"adstatus\":\"Activate\",\"stock\":10,\"rented\":0,\"rentamt\":400,\"offer\":300}}]');
/*!40000 ALTER TABLE `userCart` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userVerification`
--

DROP TABLE IF EXISTS `userVerification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userVerification` (
  `phone` varchar(10) NOT NULL,
  `otp` varchar(4) DEFAULT NULL,
  PRIMARY KEY (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userVerification`
--

LOCK TABLES `userVerification` WRITE;
/*!40000 ALTER TABLE `userVerification` DISABLE KEYS */;
INSERT INTO `userVerification` VALUES ('7803916400','2829'),('8720055987','3476');
/*!40000 ALTER TABLE `userVerification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userdetails`
--

DROP TABLE IF EXISTS `userdetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userdetails` (
  `email` varchar(100) NOT NULL,
  `phone` varchar(45) NOT NULL,
  `firstName` varchar(45) DEFAULT NULL,
  `lastName` varchar(45) DEFAULT NULL,
  `status` varchar(45) DEFAULT NULL,
  `password` varchar(45) DEFAULT NULL,
  `picture` text,
  `token` text,
  PRIMARY KEY (`email`,`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userdetails`
--

LOCK TABLES `userdetails` WRITE;
/*!40000 ALTER TABLE `userdetails` DISABLE KEYS */;
INSERT INTO `userdetails` VALUES ('gargkhushboo3093@gmail.com','8720055987','Khushboo','Garg','active','12345678',NULL,NULL),('tech2anubhav@gmail.com','7803916400','Anubhav','Rajawat','active','12345678','profile.jpg','isValid'),('tech2anubhav@yahoo.in','8085322009','Anubhav','Singh Rajawat','active','1234',NULL,'isValid');
/*!40000 ALTER TABLE `userdetails` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2022-03-30  9:23:07
