package com.smarthome.device.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.Map;
import java.util.HashMap;

@Document(collection = "devices")
public class Device {

    @Id
    private String id;
    private String name;
    private String type; // e.g. "LIGHT", "THERMOSTAT", "MOTION_SENSOR"
    private String roomId;
    private String status; // e.g. "ON", "OFF", "ACTIVE", "INACTIVE"
    private Map<String, Object> properties = new HashMap<>(); // For temperature, brightness, etc.

    public Device() {}

    public Device(String name, String type, String roomId) {
        this.name = name;
        this.type = type;
        this.roomId = roomId;
        this.status = "OFF";
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public String getRoomId() { return roomId; }
    public void setRoomId(String roomId) { this.roomId = roomId; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public Map<String, Object> getProperties() { return properties; }
    public void setProperties(Map<String, Object> properties) { this.properties = properties; }
}
