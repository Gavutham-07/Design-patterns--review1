package com.smarthome.context.engine;
import org.springframework.stereotype.Service;

@Service
public class ContextEngine implements SensorObserver {
    private ContextSnapshot currentContext = new ContextSnapshot();

    @Override
    public void onSensorEvent(String sensorType, Object value) {
        currentContext.update(sensorType, value);
        System.out.println("Context updated: " + sensorType + " = " + value);
        // Would notify Automation Engine here
    }

    public ContextSnapshot getCurrentContext() { return currentContext; }
}
