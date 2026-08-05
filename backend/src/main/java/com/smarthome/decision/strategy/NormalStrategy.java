package com.smarthome.decision.strategy;
import com.smarthome.context.engine.ContextSnapshot;
import com.smarthome.automation.builder.AutomationRule;
import org.springframework.stereotype.Component;

@Component
public class NormalStrategy implements AutomationStrategy {
    @Override
    public boolean evaluate(AutomationRule rule, ContextSnapshot context) {
        // Simple mock evaluation
        return true; 
    }
}
