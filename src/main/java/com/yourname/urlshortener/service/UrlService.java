package com.yourname.urlshortener.service;

import com.yourname.urlshortener.entity.UrlAccessLog;
import com.yourname.urlshortener.entity.UrlMapping;
import com.yourname.urlshortener.repository.UrlAccessLogRepository;
import com.yourname.urlshortener.repository.UrlRepository;
import com.yourname.urlshortener.util.QrCodeGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;
import java.util.Optional;

@Service
public class UrlService {

    private final UrlRepository urlRepository;
    private final UrlAccessLogRepository urlAccessLogRepository;
    private final QrCodeGenerator qrCodeGenerator;

    private static final String ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final int SHORT_CODE_LENGTH = 6;
    private final SecureRandom random = new SecureRandom();

    public UrlService(UrlRepository urlRepository, UrlAccessLogRepository urlAccessLogRepository,
            QrCodeGenerator qrCodeGenerator) {
        this.urlRepository = urlRepository;
        this.urlAccessLogRepository = urlAccessLogRepository;
        this.qrCodeGenerator = qrCodeGenerator;
    }

    @Transactional
    public UrlMapping shortenUrl(String originalUrl, String baseUrl) throws Exception {
        String shortCode = generateShortCode();
        // Ensure uniqueness (simple retry mechanism)
        while (urlRepository.findByShortCode(shortCode).isPresent()) {
            shortCode = generateShortCode();
        }

        UrlMapping mapping = new UrlMapping();
        mapping.setOriginalUrl(originalUrl);
        mapping.setShortCode(shortCode);

        return urlRepository.save(mapping);
    }

    public String generateQrCode(String shortUrl) throws Exception {
        return qrCodeGenerator.generateQrCodeImageUser(shortUrl, 250, 250);
    }

    @Transactional
    public Optional<UrlMapping> getOriginalUrl(String shortCode, String ipAddress, String userAgent) {
        Optional<UrlMapping> mappingOpt = urlRepository.findByShortCode(shortCode);

        if (mappingOpt.isPresent()) {
            UrlMapping mapping = mappingOpt.get();
            mapping.setClickCount(mapping.getClickCount() + 1);
            urlRepository.save(mapping);

            // Log access
            UrlAccessLog log = new UrlAccessLog();
            log.setUrlMapping(mapping);
            log.setIpAddress(ipAddress);
            log.setUserAgent(userAgent);
            urlAccessLogRepository.save(log);
        }

        return mappingOpt;
    }

    public List<UrlAccessLog> getAnalytics(String shortCode) {
        UrlMapping mapping = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("URL not found"));
        return urlAccessLogRepository.findByUrlMappingIdOrderByAccessTimeDesc(mapping.getId());
    }

    private String generateShortCode() {
        StringBuilder sb = new StringBuilder(SHORT_CODE_LENGTH);
        for (int i = 0; i < SHORT_CODE_LENGTH; i++) {
            sb.append(ALPHABET.charAt(random.nextInt(ALPHABET.length())));
        }
        return sb.toString();
    }
}
