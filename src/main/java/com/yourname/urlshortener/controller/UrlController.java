package com.yourname.urlshortener.controller;

import com.yourname.urlshortener.entity.UrlAccessLog;
import com.yourname.urlshortener.entity.UrlMapping;
import com.yourname.urlshortener.service.UrlService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
public class UrlController {

    private final UrlService urlService;

    public UrlController(UrlService urlService) {
        this.urlService = urlService;
    }

    @PostMapping("/api/shorten")
    public ResponseEntity<?> shortenUrl(@RequestBody Map<String, String> request, HttpServletRequest httpRequest) {
        String originalUrl = request.get("originalUrl");
        if (originalUrl == null || originalUrl.isEmpty()) {
            return ResponseEntity.badRequest().body("Original URL is required");
        }

        // Base URL for the short link (e.g., http://localhost:8080/)
        String baseUrl = httpRequest.getScheme() + "://" + httpRequest.getServerName() + ":"
                + httpRequest.getServerPort() + "/";

        try {
            UrlMapping mapping = urlService.shortenUrl(originalUrl, baseUrl);
            String shortUrl = baseUrl + mapping.getShortCode();
            String qrCodeBase64 = urlService.generateQrCode(shortUrl);

            return ResponseEntity.ok(Map.of(
                    "shortUrl", shortUrl,
                    "shortCode", mapping.getShortCode(),
                    "qrCodeBase64", qrCodeBase64));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error processing request: " + e.getMessage());
        }
    }

    @GetMapping("/{shortCode}")
    public void redirectToOriginal(@PathVariable String shortCode, HttpServletRequest request,
            HttpServletResponse response) throws IOException {
        String ipAddress = request.getRemoteAddr();
        String userAgent = request.getHeader("User-Agent");

        var mapping = urlService.getOriginalUrl(shortCode, ipAddress, userAgent);

        if (mapping.isPresent()) {
            response.sendRedirect(mapping.get().getOriginalUrl());
        } else {
            response.sendError(HttpServletResponse.SC_NOT_FOUND, "Short URL not found");
        }
    }

    @GetMapping("/api/analytics/{shortCode}")
    public ResponseEntity<?> getAnalytics(@PathVariable String shortCode) {
        try {
            List<UrlAccessLog> logs = urlService.getAnalytics(shortCode);
            return ResponseEntity.ok(logs);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("URL not found");
        }
    }
}
