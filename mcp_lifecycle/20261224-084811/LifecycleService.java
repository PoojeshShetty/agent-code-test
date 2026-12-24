package com.example.lifecycle;

import java.util.ArrayList;
import java.util.List;

public class LifecycleService {

    private final List<String> items = new ArrayList<>();

    public String ping() {
        return "pong";
    }

    public int addItem(String name) {
        items.add(name);
        return items.size();
    }

    public int itemCount() {
        return items.size();
    }

    public String describe() {
        return ping() + ":" + itemCount();
    }
}
