CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombrePadre` varchar(255) NOT NULL,
	`nombreJugador` varchar(255) NOT NULL,
	`edadJugador` int NOT NULL,
	`telefono` varchar(20) NOT NULL,
	`email` varchar(320) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
