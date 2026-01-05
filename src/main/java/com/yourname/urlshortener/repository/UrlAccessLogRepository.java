package com.yourname.urlshortener.repository;

import com.yourname.urlshortener.entity.UrlAccessLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UrlAccessLogRepository extends JpaRepository<UrlAccessLog, Long> {
    List<UrlAccessLog> findByUrlMappingIdOrderByAccessTimeDesc(Long urlMappingId);
}
