
import psutil

cpu = psutil.cpu_percent(interval=1)
memory = psutil.virtual_memory().percent
disk = psutil.disk_usage('C:\\').percent

print("===== System Health Report =====")
print(f"CPU Usage: {cpu}%")
print(f"Memory Usage: {memory}%")
print(f"Disk Usage: {disk}%")

if cpu > 80:
    print("WARNING: CPU Usage is High!")

if memory > 80:
    print("WARNING: Memory Usage is High!")


if disk > 80:
    print("WARNING: Disk Usage is High!")
