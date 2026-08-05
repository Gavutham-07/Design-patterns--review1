package com.smarthome.device.entity;
import com.smarthome.device.adapter.SmartDevice;

public class Light implements SmartDevice {
    private String id;
    private boolean isOn;
    
    public Light(String id) { this.id = id; this.isOn = false; }
    
    @Override public String getId() { return id; }
    @Override public String getType() { return "LIGHT"; }
    @Override public void turnOn() { this.isOn = true; }
    @Override public void turnOff() { this.isOn = false; }
    @Override public boolean isOn() { return isOn; }
    @Override public String getStatus() { return isOn ? "ON" : "OFF"; }
}
