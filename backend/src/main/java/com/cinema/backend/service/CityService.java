package com.cinema.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cinema.backend.repository.CityRepository;

@Service
public class CityService {

    private final CityRepository cityRepository;

    public CityService(CityRepository cityRepository) {
        this.cityRepository = cityRepository;
    }

    public List<String> getAllCities() {
        return cityRepository.findAllCities();
    }
}