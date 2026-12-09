package com.famroot.famie;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AskController {

    private final RetrievalService retrievalService;

    public AskController(RetrievalService retrievalService) {
        this.retrievalService = retrievalService;
    }

    @PostMapping("/ask")
    public ResponseEntity<AskResponse> ask(
            @Valid @RequestBody AskRequest request) {

        List<JsonNode> matches = retrievalService.search(
            request.question(),
            request.pageContext()
        );

        if (matches.isEmpty()) {
            return ResponseEntity.ok(
                new AskResponse(
                    "I couldn't find information about that in the Famroot help content. I can currently help with the Connects family tree features.",
                    List.of(),
                    false
                )
            );
        }

        JsonNode bestMatch = matches.stream()
        .filter(resource -> "help".equals(resource.path("type").asText()))
        .findFirst()
        .orElse(matches.get(0));

        String answer = bestMatch.path("text").asText("");

        List<ReferenceResponse> references = matches.stream()
            .map(resource -> new ReferenceResponse(
                resource.path("type").asText(),
                resource.path("title").asText(),
                resource.path("url").asText(),
                "This resource contains information relevant to your question."
            ))
            .toList();

        return ResponseEntity.ok(
            new AskResponse(
                answer,
                references,
                true
            )
        );
    }
}