// SINGLETON PATTERN - House
class House {
    constructor() {
        if (House.instance) {
            return House.instance;
        }
        
        this.devices = [];
        this.users = [];
        this.doors = [];
        this.lights = [];
        
        House.instance = this;
        return this;
    }
    
    addDevice(device) {
        this.devices.push(device);
    }
    
    addUser(user) {
        this.users.push(user);
    }
    
    addDoor(door) {
        this.doors.push(door);
    }
    
    addLight(light) {
        this.lights.push(light);
    }
    
    getAllDevices() {
        return [...this.devices, ...this.doors, ...this.lights];
    }
}

// DEVICE CLASSES
class Light {
    constructor(room) {
        this.room = room;
        this.isOn = false;
    }
    
    turnOn() {
        this.isOn = true;
        console.log(`Light in ${this.room} turned on`);
    }
    
    turnOff() {
        this.isOn = false;
        console.log(`Light in ${this.room} turned off`);
    }
    
    getStatus() {
        return this.isOn ? 'on' : 'off';
    }
}

class Door {
    constructor(location) {
        this.location = location;
        this.isLocked = true;
        this.isOpen = false;
    }
    
    lock() {
        this.isLocked = true;
        this.isOpen = false;
        console.log(`Door at ${this.location} locked`);
    }
    
    unlock() {
        this.isLocked = false;
        console.log(`Door at ${this.location} unlocked`);
    }
    
    open() {
        if (!this.isLocked) {
            this.isOpen = true;
            console.log(`Door at ${this.location} opened`);
        } else {
            console.log(`Cannot open locked door at ${this.location}`);
        }
    }
    
    close() {
        this.isOpen = false;
        console.log(`Door at ${this.location} closed`);
    }
    
    getStatus() {
        return {
            locked: this.isLocked,
            open: this.isOpen
        };
    }
}

class MusicSystem {
    constructor() {
        this.isOn = false;
        this.volume = 50;
    }
    
    turnOn() {
        this.isOn = true;
        console.log('Music system turned on');
    }
    
    turnOff() {
        this.isOn = false;
        console.log('Music system turned off');
    }
    
    setVolume(volume) {
        this.volume = volume;
        console.log(`Volume set to ${volume}`);
    }
}

// COMMAND PATTERN
class LightOnCommand {
    constructor(light) {
        this.light = light;
    }
    
    execute() {
        this.light.turnOn();
    }
}

class LightOffCommand {
    constructor(light) {
        this.light = light;
    }
    
    execute() {
        this.light.turnOff();
    }
}

class DoorLockCommand {
    constructor(door) {
        this.door = door;
    }
    
    execute() {
        this.door.close();
        this.door.lock();
    }
}

class DoorUnlockCommand {
    constructor(door) {
        this.door = door;
    }
    
    execute() {
        this.door.unlock();
        this.door.open();
    }
}

class RemoteControl {
    constructor() {
        this.command = null;
    }
    
    setCommand(command) {
        this.command = command;
    }
    
    pressButton() {
        if (this.command) {
            this.command.execute();
        }
    }
}

// FACADE PATTERN
class SmartHomeFacade {
    constructor(house) {
        this.house = house;
        this.musicSystem = new MusicSystem();
    }
    
    leaveHome() {
        console.log('\nLeaving home...');
        
        // Turn off all lights
        this.house.lights.forEach(light => light.turnOff());
        
        // Close and lock all doors
        this.house.doors.forEach(door => {
            door.close();
            door.lock();
        });
        
        // Turn off music
        this.musicSystem.turnOff();
        
        console.log('House prepared for departure\n');
    }
    
    arriveHome() {
        console.log('\nArriving home...');
        
        // Unlock main doors
        if (this.house.doors.length > 0) {
            this.house.doors[0].unlock();
            this.house.doors[0].open();
        }
        
        // Turn on lights in main rooms
        this.house.lights.forEach(light => light.turnOn());
        
        // Turn on music
        this.musicSystem.turnOn();
        this.musicSystem.setVolume(30);
        
        console.log('Welcome home!\n');
    }
}

// MEDIATOR PATTERN
class User {
    constructor(name, chatRoom) {
        this.name = name;
        this.chatRoom = chatRoom;
    }
    
    sendMessage(message, recipient = null) {
        this.chatRoom.sendMessage(message, this, recipient);
    }
    
    receiveMessage(message, sender) {
        console.log(`${this.name} received message from ${sender.name}: "${message}"`);
    }
}

class HouseChatRoom {
    constructor() {
        this.users = [];
    }
    
    addUser(user) {
        this.users.push(user);
    }
    
    sendMessage(message, sender, recipient = null) {
        if (recipient) {
            // Private message
            recipient.receiveMessage(message, sender);
        } else {
            // Message to everyone
            this.users.forEach(user => {
                if (user !== sender) {
                    user.receiveMessage(message, sender);
                }
            });
        }
    }
}

// STRATEGY PATTERN
class EcoMode {
    heat(temperature) {
        const targetTemp = Math.max(temperature, 18);
        console.log(`Eco mode: heating to ${targetTemp}°C (energy saving)`);
        return targetTemp;
    }
}

class ComfortMode {
    heat(temperature) {
        const targetTemp = Math.max(temperature, 22);
        console.log(`Comfort mode: heating to ${targetTemp}°C (maximum comfort)`);
        return targetTemp;
    }
}

class HeatingSystem {
    constructor() {
        this.strategy = new ComfortMode();
        this.currentTemp = 20;
        this.observers = [];
    }
    
    setStrategy(strategy) {
        this.strategy = strategy;
        console.log('Heating strategy changed');
    }
    
    heat() {
        this.currentTemp = this.strategy.heat(this.currentTemp);
        this.notifyObservers();
    }
    
    // Observer pattern methods
    addObserver(observer) {
        this.observers.push(observer);
    }
    
    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    
    notifyObservers() {
        this.observers.forEach(observer => observer.update(this.currentTemp));
    }
}

// OBSERVER PATTERN
class TemperatureSensor {
    constructor() {
        this.temperature = 20;
        this.observers = [];
    }
    
    addObserver(observer) {
        this.observers.push(observer);
    }
    
    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    
    notifyObservers() {
        this.observers.forEach(observer => observer.update(this.temperature));
    }
    
    setTemperature(temp) {
        this.temperature = temp;
        console.log(`Temperature changed to ${temp}°C`);
        this.notifyObservers();
    }
}

class HeatingSystemObserver {
    constructor(heatingSystem) {
        this.heatingSystem = heatingSystem;
    }
    
    update(temperature) {
        if (temperature < 18) {
            console.log(`Temperature ${temperature}°C is too low, starting heating`);
            this.heatingSystem.heat();
        }
    }
}

// PROXY PATTERN
class LightProxy {
    constructor(light, house) {
        this.light = light;
        this.house = house;
    }
    
    turnOff() {
        // Check if any doors are open
        const openDoors = this.house.doors.filter(door => door.isOpen);
        if (openDoors.length > 0) {
            console.log('Cannot turn off lights while doors are open!');
            openDoors.forEach(door => {
                console.log(`   - Door at ${door.location} is open`);
            });
            return;
        }
        
        this.light.turnOff();
    }
    
    turnOn() {
        this.light.turnOn();
    }
}

// DECORATOR PATTERN
class LogCommand {
    constructor(command, commandName) {
        this.command = command;
        this.commandName = commandName;
    }
    
    execute() {
        console.log(`LOG: Executing command "${this.commandName}"`);
        const startTime = Date.now();
        
        this.command.execute();
        
        const endTime = Date.now();
        console.log(`LOG: Command "${this.commandName}" executed in ${endTime - startTime}ms`);
    }
}

// ADAPTER PATTERN
class OldDevice {
    constructor(name) {
        this.name = name;
        this.state = false;
    }
    
    oldTurnOn() {
        this.state = true;
        console.log(`Old device ${this.name} turned on (legacy method)`);
    }
    
    oldTurnOff() {
        this.state = false;
        console.log(`Old device ${this.name} turned off (legacy method)`);
    }
}

class DeviceAdapter {
    constructor(oldDevice) {
        this.oldDevice = oldDevice;
    }
    
    turnOn() {
        this.oldDevice.oldTurnOn();
    }
    
    turnOff() {
        this.oldDevice.oldTurnOff();
    }
}

class OldDeviceOnCommand {
    constructor(adapter) {
        this.adapter = adapter;
    }
    
    execute() {
        this.adapter.turnOn();
    }
}

class OldDeviceOffCommand {
    constructor(adapter) {
        this.adapter = adapter;
    }
    
    execute() {
        this.adapter.turnOff();
    }
}

// DAY SIMULATOR
class DaySimulator {
    constructor() {
        this.setupHouse();
        this.setupUsers();
        this.setupDevices();
        this.setupObservers();
    }
    
    setupHouse() {
        // Create house (Singleton)
        this.house = new House();
        this.house2 = new House();
        
        console.log('Creating house (Singleton test):');
        console.log('myHouse1 === myHouse2:', this.house === this.house2);
        
        // Add devices
        this.livingRoomLight = new Light('living room');
        this.kitchenLight = new Light('kitchen');
        this.bedroomLight = new Light('bedroom');
        
        this.frontDoor = new Door('front entrance');
        this.backDoor = new Door('back entrance');
        
        this.house.addLight(this.livingRoomLight);
        this.house.addLight(this.kitchenLight);
        this.house.addLight(this.bedroomLight);
        this.house.addDoor(this.frontDoor);
        this.house.addDoor(this.backDoor);
        
        // Facade
        this.facade = new SmartHomeFacade(this.house);
    }
    
    setupUsers() {
        // Chat mediator
        this.chatRoom = new HouseChatRoom();
        
        this.john = new User('John', this.chatRoom);
        this.mary = new User('Mary', this.chatRoom);
        this.bob = new User('Bob', this.chatRoom);
        
        this.chatRoom.addUser(this.john);
        this.chatRoom.addUser(this.mary);
        this.chatRoom.addUser(this.bob);
        
        this.house.addUser(this.john);
        this.house.addUser(this.mary);
        this.house.addUser(this.bob);
    }
    
    setupDevices() {
        // Heating system with strategies
        this.heatingSystem = new HeatingSystem();
        this.ecoMode = new EcoMode();
        this.comfortMode = new ComfortMode();
        
        // Temperature sensor
        this.tempSensor = new TemperatureSensor();
        
        // Remote Control with commands
        this.remote = new RemoteControl();
        
        // Old device with adapter
        this.oldRadio = new OldDevice('Radio');
        this.radioAdapter = new DeviceAdapter(this.oldRadio);
    }
    
    setupObservers() {
        // Subscribe heating system to temperature sensor
        const heatingObserver = new HeatingSystemObserver(this.heatingSystem);
        this.tempSensor.addObserver(heatingObserver);
    }
    
    async simulateDay() {
        console.log('\nSTART OF SMART HOUSE DAY SIMULATION\n');
        console.log('='.repeat(60));
        
        // Morning
        await this.simulateMorning();
        
        // Day
        await this.simulateDay_();
        
        // Evening
        await this.simulateEvening();
        
        console.log('\nEND OF DAY SIMULATION');
        console.log('='.repeat(60));
    }
    
    async simulateMorning() {
        console.log('\nMORNING - John arrives home');
        console.log('-'.repeat(40));
        
        // John arrives home (Facade)
        this.facade.arriveHome();
        
        await this.sleep(1000);
        
        // John writes message in chat (Mediator)
        console.log('\nResident chat:');
        this.john.sendMessage('Good morning everyone! I am home');
        
        await this.sleep(500);
        
        // Mary replies privately
        this.mary.sendMessage('Hi John! How are you?', this.john);
        
        await this.sleep(1000);
        
        // Change heating strategy to eco mode
        console.log('\nChanging heating to eco mode:');
        this.heatingSystem.setStrategy(this.ecoMode);
        this.heatingSystem.heat();
    }
    
    async simulateDay_() {
        console.log('\nDAY - Working with devices');
        console.log('-'.repeat(40));
        
        // Test commands with decorator logging
        console.log('\nTesting commands with logging:');
        
        const lightOnCommand = new LightOnCommand(this.kitchenLight);
        const loggedLightOn = new LogCommand(lightOnCommand, 'Turn on kitchen light');
        
        this.remote.setCommand(loggedLightOn);
        this.remote.pressButton();
        
        await this.sleep(1000);
        
        // Test adapter for old device
        console.log('\nConnecting old device through adapter:');
        const oldDeviceOn = new OldDeviceOnCommand(this.radioAdapter);
        const loggedOldDevice = new LogCommand(oldDeviceOn, 'Turn on old radio');
        
        this.remote.setCommand(loggedOldDevice);
        this.remote.pressButton();
        
        await this.sleep(1000);
        
        // Test temperature change (Observer)
        console.log('\nSimulating temperature change:');
        this.tempSensor.setTemperature(15); // Low temperature
        
        await this.sleep(1000);
        
        this.tempSensor.setTemperature(25); // High temperature
    }
    
    async simulateEvening() {
        console.log('\nEVENING - Preparing to leave');
        console.log('-'.repeat(40));
        
        // Bob writes in chat
        console.log('\nResident chat:');
        this.bob.sendMessage('I am going to sleep. Will turn off bedroom light');
        
        await this.sleep(1000);
        
        // Test Proxy - try to turn off light with open doors
        console.log('\nTesting Proxy - doors are open:');
        this.frontDoor.unlock();
        this.frontDoor.open();
        
        const lightProxy = new LightProxy(this.livingRoomLight, this.house);
        lightProxy.turnOff(); // Will not allow turning off
        
        await this.sleep(1000);
        
        // Close doors and turn off light
        console.log('\nClosing doors and turning off light:');
        this.frontDoor.close();
        this.frontDoor.lock();
        lightProxy.turnOff(); // Now will allow
        
        await this.sleep(1000);
        
        // Change to comfort mode for night
        console.log('\nChanging to comfort heating mode:');
        this.heatingSystem.setStrategy(this.comfortMode);
        this.heatingSystem.heat();
        
        await this.sleep(1000);
        
        // Everyone goes to sleep
        console.log('\nAll residents preparing for sleep:');
        this.mary.sendMessage('Good night everyone!');
        
        await this.sleep(500);
        
        // Use facade to leave
        this.facade.leaveHome();
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// LAUNCH SIMULATION
document.addEventListener('DOMContentLoaded', async () => {
    const simulator = new DaySimulator();
    await simulator.simulateDay();
});