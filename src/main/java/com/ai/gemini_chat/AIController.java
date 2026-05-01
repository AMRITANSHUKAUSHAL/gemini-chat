package com.ai.gemini_chat;


import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@AllArgsConstructor
@RequestMapping("/api/qna")
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    private final QnAService qnAService;
    @PostMapping("/ask")
    public ResponseEntity<String> askQuestion(@RequestBody Map<String,String> payload){
        String questions = payload.get("question");
        String answer = qnAService.getAnswer(questions);

        return ResponseEntity.ok(answer);
    }

}
