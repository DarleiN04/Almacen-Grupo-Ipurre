-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 25, 2025 at 11:00 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `almacen_constructora`
--

-- --------------------------------------------------------

--
-- Table structure for table `materials`
--

CREATE TABLE `materials` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `unit` varchar(20) NOT NULL,
  `min_stock` int(11) NOT NULL,
  `current_stock` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `materials`
--

INSERT INTO `materials` (`id`, `name`, `unit`, `min_stock`, `current_stock`, `created_at`) VALUES
(12, 'Taladro', 'S/10', 1, 9, '2025-08-25 20:47:25');

-- --------------------------------------------------------

--
-- Table structure for table `movements`
--

CREATE TABLE `movements` (
  `id` bigint(20) NOT NULL,
  `material_id` int(11) NOT NULL,
  `work_id` int(11) NOT NULL,
  `movement_type` enum('SALIDA','DEVOLUCION') NOT NULL,
  `quantity` int(11) NOT NULL,
  `notes` varchar(255) DEFAULT NULL,
  `moved_at` datetime NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `movements`
--

INSERT INTO `movements` (`id`, `material_id`, `work_id`, `movement_type`, `quantity`, `notes`, `moved_at`) VALUES
(9, 12, 5, 'SALIDA', 1, '', '2025-08-25 15:48:17');

--
-- Triggers `movements`
--
DELIMITER $$
CREATE TRIGGER `trg_mov_before_delete` BEFORE DELETE ON `movements` FOR EACH ROW BEGIN
  DECLARE curr DECIMAL(12,2);
  SELECT current_stock INTO curr FROM materials WHERE id = OLD.material_id FOR UPDATE;

  IF OLD.movement_type = 'SALIDA' THEN
    UPDATE materials SET current_stock = current_stock + OLD.quantity WHERE id = OLD.material_id;
  ELSE
    IF curr < OLD.quantity THEN
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No se puede eliminar: dejaría stock negativo';
    END IF;
    UPDATE materials SET current_stock = current_stock - OLD.quantity WHERE id = OLD.material_id;
  END IF;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `trg_mov_before_insert` BEFORE INSERT ON `movements` FOR EACH ROW BEGIN
  DECLARE curr DECIMAL(12,2);
  -- Bloqueo de fila del material para consistencia
  SELECT current_stock INTO curr FROM materials WHERE id = NEW.material_id FOR UPDATE;

  IF NEW.movement_type = 'SALIDA' THEN
    IF curr < NEW.quantity THEN
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stock insuficiente para SALIDA';
    END IF;
    UPDATE materials SET current_stock = current_stock - NEW.quantity WHERE id = NEW.material_id;
  ELSE
    UPDATE materials SET current_stock = current_stock + NEW.quantity WHERE id = NEW.material_id;
  END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `works`
--

CREATE TABLE `works` (
  `id` int(11) NOT NULL,
  `name` varchar(120) NOT NULL,
  `location` varchar(150) DEFAULT NULL,
  `status` enum('ACTIVA','PAUSADA','CERRADA') NOT NULL DEFAULT 'ACTIVA',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `works`
--

INSERT INTO `works` (`id`, `name`, `location`, `status`, `created_at`) VALUES
(1, 'Edificio Santa Rosa', 'Ayacucho Centro', 'ACTIVA', '2025-08-25 15:18:52'),
(2, 'Puente San Juan', 'Quinua', 'ACTIVA', '2025-08-25 15:18:52'),
(3, 'Proyecto San Sebastian', 'Av Ejercito', 'ACTIVA', '2025-08-25 16:41:11'),
(5, 'Puente San Sebastian', 'Av ramon Castilla 355', 'ACTIVA', '2025-08-25 20:11:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `materials`
--
ALTER TABLE `materials`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `movements`
--
ALTER TABLE `movements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_mov_mat` (`material_id`),
  ADD KEY `fk_mov_work` (`work_id`);

--
-- Indexes for table `works`
--
ALTER TABLE `works`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `materials`
--
ALTER TABLE `materials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `movements`
--
ALTER TABLE `movements`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `works`
--
ALTER TABLE `works`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `movements`
--
ALTER TABLE `movements`
  ADD CONSTRAINT `fk_mov_mat` FOREIGN KEY (`material_id`) REFERENCES `materials` (`id`),
  ADD CONSTRAINT `fk_mov_work` FOREIGN KEY (`work_id`) REFERENCES `works` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
