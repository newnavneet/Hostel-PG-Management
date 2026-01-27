package com.example.hostelhub.hostelhub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin
@SpringBootApplication
public class HostelhubApplication {

	public static void main(String[] args) {
		SpringApplication.run(HostelhubApplication.class, args);
	}

}
