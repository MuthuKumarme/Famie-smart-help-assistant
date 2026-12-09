package com.famroot.famie;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class RetrievalService {

    private final CorpusService corpusService;

    private static final double MIN_SCORE = 8.0;

    private static final Set<String> STOP_WORDS = Set.of(
        "how", "do", "i", "a", "an", "the", "is", "are",
        "to", "my", "me", "on", "in", "of", "for", "and",
        "can", "we", "it", "this", "that", "what", "with",
        "who", "where", "when", "please", "help", "want",
        "would", "could", "should", "your", "you", "their",
        "family", "tree", "connect", "connected",
        "add", "adding", "show", "tell"
    );

    private static final Map<String, String> SYNONYMS = Map.ofEntries(
        Map.entry("sister", "sibling"),
        Map.entry("brother", "sibling"),
        Map.entry("siblings", "sibling"),
        Map.entry("sis", "sibling"),
        Map.entry("bro", "sibling"),

        Map.entry("dad", "father"),
        Map.entry("daddy", "father"),
        Map.entry("father", "father"),
        Map.entry("mom", "mother"),
        Map.entry("mum", "mother"),
        Map.entry("mummy", "mother"),

        Map.entry("wife", "spouse"),
        Map.entry("husband", "spouse"),
        Map.entry("partner", "spouse"),
        Map.entry("wives", "spouse"),
        Map.entry("husbands", "spouse"),

        Map.entry("pets", "pet"),
        Map.entry("puppy", "pet"),
        Map.entry("dog", "pet"),
        Map.entry("dogs", "pet"),
        Map.entry("cat", "pet"),
        Map.entry("cats", "pet"),

        Map.entry("children", "child"),
        Map.entry("sons", "son"),
        Map.entry("daughters", "daughter"),
        Map.entry("parents", "parent"),
        Map.entry("adopted", "adoption")
    );

    public RetrievalService(CorpusService corpusService) {
        this.corpusService = corpusService;
    }

    public List<JsonNode> search(String question, String pageContext) {

        List<JsonNode> results = new ArrayList<>();

        if (question == null || question.isBlank()) {
            return results;
        }

        Set<String> keywords = extractKeywords(question);

        if (keywords.isEmpty()) {
            return results;
        }

        for (JsonNode resource : corpusService.getResources()) {

            double score = 0;

            Set<String> titleWords =
                tokenize(resource.path("title").asText());

            Set<String> textWords =
                tokenize(resource.path("text").asText());

            Set<String> tagWords = new HashSet<>();

            for (JsonNode tag : resource.path("tags")) {
                tagWords.addAll(tokenize(tag.asText()));
            }

            // Specific title matches receive the highest weight.
            for (String keyword : keywords) {

                if (titleWords.contains(keyword)) {
                    score += 10;
                }

                if (tagWords.contains(keyword)) {
                    score += 8;
                }

                if (textWords.contains(keyword)) {
                    score += 1;
                }
            }

            // Search image descriptions and video transcripts.
            for (JsonNode media : resource.path("media")) {

                String mediaText =
                    media.path("alt").asText("") + " " +
                    media.path("transcript").asText("");

                Set<String> mediaWords = tokenize(mediaText);

                for (String keyword : keywords) {
                    if (mediaWords.contains(keyword)) {
                        score += 2;
                    }
                }

                for (JsonNode annotation : media.path("annotations")) {

                    Set<String> annotationWords =
                        tokenize(annotation.asText());

                    for (String keyword : keywords) {
                        if (annotationWords.contains(keyword)) {
                            score += 2;
                        }
                    }
                }
            }

            // Prefer help articles when relevance is otherwise comparable.
            if ("help".equals(resource.path("type").asText())) {
                score += 2;
            }

            // Apply page-context boost.
            if (pageContext != null && !pageContext.isBlank()) {

                for (JsonNode context : resource.path("contexts")) {

                    if (context.asText()
                        .equalsIgnoreCase(pageContext)) {

                        score += 2;
                        break;
                    }
                }
            }

            if (score >= MIN_SCORE) {

                ObjectNode copy = resource.deepCopy();

                copy.put("_retrievalScore", score);

                results.add(copy);
            }
        }

        results.sort(
            Comparator.comparingDouble(
                (JsonNode node) ->
                    node.path("_retrievalScore").asDouble()
            ).reversed()
        );

        return results.stream()
            .limit(4)
            .toList();
    }

    private Set<String> extractKeywords(String question) {

        Set<String> keywords = tokenize(question);

        keywords.removeAll(STOP_WORDS);

        return keywords;
    }

    private Set<String> tokenize(String input) {

        Set<String> words = new HashSet<>();

        String[] tokens = input.toLowerCase()
            .replaceAll("[^a-z0-9\\s]", " ")
            .split("\\s+");

        for (String token : tokens) {

            if (token.length() <= 1) {
                continue;
            }

            String normalized = SYNONYMS.getOrDefault(
                token,
                normalizePlural(token)
            );

            words.add(normalized);
        }

        return words;
    }

    private String normalizePlural(String word) {

        if (word.endsWith("ies") && word.length() > 4) {
            return word.substring(0, word.length() - 3) + "y";
        }

        if (word.endsWith("s")
                && !word.endsWith("ss")
                && word.length() > 3) {
            return word.substring(0, word.length() - 1);
        }

        return word;
    }
}
