package com.famroot.famie;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.file.Path;
import java.nio.file.Paths;

@Service
public class CorpusService {

    private final ObjectMapper objectMapper;

    @Value("${famie.corpus.path}")
    private String corpusPath;

    private JsonNode corpus;
    private JsonNode resources;

    public CorpusService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    public void loadCorpus() {
        try {
            Path path = Paths.get(corpusPath);

            corpus = objectMapper.readTree(path.toFile());
            resources = corpus.path("resources");

            if (!resources.isArray()) {
                throw new IllegalStateException(
                    "Corpus does not contain a valid resources array."
                );
            }

            System.out.println(
                "Famie corpus loaded successfully: "
                + resources.size() + " resources."
            );

        } catch (Exception exception) {
            throw new IllegalStateException(
                "Unable to load Famie corpus from: " + corpusPath,
                exception
            );
        }
    }

    public JsonNode getResources() {
        return resources;
    }

    public JsonNode getMetadata() {
        return corpus.path("meta");
    }

    public int getResourceCount() {
        return resources.size();
    }
}
