package com.smarthome.automation.builder;

public class AutomationRuleBuilder {
    private String id;
    private String condition;
    private String action;

    public AutomationRuleBuilder id(String id) { this.id = id; return this; }
    public AutomationRuleBuilder when(String condition) { this.condition = condition; return this; }
    public AutomationRuleBuilder then(String action) { this.action = action; return this; }
    
    public AutomationRule build() {
        return new AutomationRule(id, condition, action);
    }
}
