package com.smarthome.context.engine;
import java.util.HashMap;
import java.util.Map;

public class ContextSnapshot {
    private Map<String, Object> state = new HashMap<>();
    public void update(String key, Object value) { state.put(key, value); }
    public Object get(String key) { return state.get(key); }
}
