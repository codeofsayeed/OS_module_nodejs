const os= require('os');

console.log(`OS Platform: ${os.platform()}`);                   // returns the platform of ur system like win32, linux, darwin etc.
console.log(`Is Windows Platform:${os.platform()==='win32'}`);       //Checks wheather the OS platform is windows or not.
console.log(`Is Linus Platform:${os.platform()==='linux'}`);          //Checks wheather the OS platform is linux or not.
console.log(`Is MacOS Platform:${os.platform()==='darwin'}`);           //Checks wheather the OS platform is macOS or not
console.log(`OS Architecture: ${os.arch()}`);                   // returns the architecture of ur system like x64, arm, arm64 etc.
console.log(`Is 32-bit Architecture:${os.arch()==='x32'}`);    //Checks wheather the system architecture is 32-bit or not.
console.log(`Is 64-bit Architecture:${os.arch()==='x64'}`);       //Checks wheather the system architecture is 64-bit or not.  
console.log(`CPU Cores: ${os.cpus()}`);                        //returns detailed info about each CPU core about ur system.
console.log(`CPU Cores: ${os.cpus().length}`);                 // Number of CPU cores has in ur system.
console.log(`Hostname:${os.hostname()}`);                       //Returns the hostname of ur system.
console.log(`User Info:${JSON.stringify(os.userInfo())}`);        //Returns the current logged-in user info.
console.log(`System Version:${os.version()}`);               //Returns the OS version of ur system.
console.log(`System Release:${os.release()}`);                 //Returns the OS release details of ur system.
console.log(`Total Memory: ${os.totalmem()}`);                 //Returns the total memory of ur system.
console.log(`Free Memory: ${os.freemem()}`);                  //Returns the free memory available in ur system.
console.log(`Home Directory: ${os.homedir()}`);             //Returns the current user's home directory path.
console.log(`Temporary Directory:${os.tmpdir()}`);           //Returns the temporary directory path of ur system
console.log(`Uptime:${os.uptime()} seconds`);               //Returns the system uptime in seconds[generally this time is calculate in seconds.]
console.log(`Network Interface:${JSON.stringify(os.networkInterfaces())}`);     //Returns the network interfaces available in ur system.

  
{/**  

    Q:What is the endianness of the CPU?
    A:The endianness of the CPU refers to the order in which bytes are arranged within larger data types (like integers) when stored in memory. There are two main types of endianness:
    1.Big-endian (BE): In big-endian format, the most significant byte (the "big end") is stored at the lowest memory address, followed by the less significant bytes. For example, the 
    hexadecimal number 0x12345678 would be stored in memory as:
    Address:   0x00  0x01  0x02  0x03.
    2.Little-endian (LE): In little-endian format, the least significant byte (the "little end") is stored at the lowest memory address, followed by the more significant bytes. Using 
    the same example, the hexadecimal number 0x12345678 would be stored in memory as:
    Address:   0x00  0x01  0x02  0x03.
    The choice of endianness can affect how data is interpreted when read from memory, especially when transferring data between systems with different endianness. Most modern desktop and server
    processors, such as x86 and x86-64 architectures, use little-endian format. However, some architectures, like certain RISC processors, may use big-endian format. 
    
**/}
console.log(`System Endianness:${os.endianness()}`);     //Returns the endianness of the CPU (either 'BE' for big-endian or 'LE' for little-endian).

{/**
    
    Q:What is Load Average/ os.loadavg()?
    A:Load average is a measure of the amount of computational work that a computer system is performing. It represents the average number of processes that are either in a runnable or 
    uninterruptible state over a specific period of time. The load average is typically expressed as three numbers, which correspond to the average load over the last 1 minute, 5 minutes, 
    and 15 minutes. 

    These numbers provide insight into the system's workload and can help administrators assess its performance and responsiveness.
    1.1-minute load average: This value indicates the average number of processes in the runnable or uninterruptible state over the last minute.
    2.5-minute load average: This value represents the average number of processes in the runnable or uninterruptible state over the last five minutes.
    3.15-minute load average: This value reflects the average number of processes in the runnable or uninterruptible state over the last fifteen minutes.

    The load average values are calculated by the operating system's kernel and are often displayed in system monitoring tools. A higher load average indicates a busier system, while a lower 
    load average suggests that the system is less busy. It's important to note that the load average is not a direct measure of CPU utilization but rather a reflection of the overall system 
    activity, including processes waiting for CPU time, I/O operations, and other factors.


    In Python, you can retrieve the load average using the os.getloadavg() function, which returns a tuple containing the 1, 5, and 15-minute load averages.
    
**/}
console.log(`Load Average:${os.loadavg()}`);           //Returns an array containing the 1, 5, and 15 minute load averages.



{/**

    Q:What is the End-of-Line (EOL) Marker?
    A:The End-of-Line (EOL) marker is a special character or sequence of characters used to signify the end of a line of text in a file or a string. Different operating systems use different
    EOL markers, which can lead to compatibility issues when transferring text files between systems. The most common EOL markers are:
    1.Unix/Linux and macOS (since macOS X): The EOL marker is represented by a single Line Feed (LF) character, which is denoted as '\n' in programming languages.
    2.Windows: The EOL marker is represented by a combination of two characters: Carriage Return (CR) followed by Line Feed (LF), denoted as '\r\n'.
    3.Old macOS (before macOS X): The EOL marker was represented by a single Carriage Return (CR) character, denoted as '\r'.

    When working with text files or strings in programming, it's important to be aware of the EOL marker used by the target operating system to ensure proper formatting and compatibility. 
    
    
**/}

console.log(`EOL Marker: ${JSON.stringify(os.EOL)}`);         //Returns the end-of-line marker for the current operating system.
   




       


