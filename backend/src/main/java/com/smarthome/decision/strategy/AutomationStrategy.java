package com.smarthome.decision.strategy;
import com.smarthome.context.engine.ContextSnapshot;
import com.smarthome.automation.builder.AutomationRule;

public interface AutomationStrategy {
    boolean evaluate(AutomationRule rule, ContextSnapshot context);
}
