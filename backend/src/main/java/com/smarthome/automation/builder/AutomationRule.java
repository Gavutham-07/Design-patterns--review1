package com.smarthome.automation.builder;

public class AutomationRule {
    private String id;
    private String condition;
    private String action;
    
    // Package-private constructor for Builder
    AutomationRule(String id, String condition, String action) {
        this.id = id;
        this.condition = condition;
        this.action = action;
    }
    
    public String getId() { return id; }
    public String getCondition() { return condition; }
    public String getAction() { return action; }
}
