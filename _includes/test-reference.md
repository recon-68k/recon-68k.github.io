<div class="test-reference" markdown="1">

Available diagnostics vary by model.

## Core Tests

Core diagnostic tests for ROM, RAM, and VRAM.

| Test | Description |
|------|-------------|
| ROM Checksum Test | Runs the built-in ROM checksum test and verifies known ROM. |
| Memory Size | Runs the built-in Memory Size Test and reports the total RAM detected. |
| Data/Address Bus Tests | Attempts to identify faulted data or address lines. |
| Mod3 RAM Test | Runs the built-in Mod3 RAM Test for the range of RAM reported by the Memory Size test. |
| Reverse Mod3 RAM Test | Runs the built-in Reverse Mod3 RAM Test for the range of RAM reported by the Memory Size test. |
| Extra RAM Test | Runs the built-in Extra RAM Test for the range of RAM reported by the Memory Size test. |
| VRAM Test | Runs the Mod3 RAM test on the VRAM for on-board video output. |

## Secondary Tests

Tests for additional logic board components — SCC, VIA, SCSI, FPU, and others.

| Test | Description |
|------|-------------|
| SCC Registers | Runs the built-in serial controller chip (SCC) registers test. |
| SCC Loopback | Runs the built-in serial controller chip (SCC) internal loopback mode test. |
| SCC Timer Interrupts | Runs the built-in serial controller chip (SCC) timer interrupts test. |
| VIA Timers | Runs Versatile Interface Adapter (VIA) chip timer tests. |
| Real-Time Clock Chip Test | Tests the real-time clock (RTC) chip time registers and one-second interrupt. |
| PRAM Test | Tests the PRAM in the real-time clock chip. |
| SCSI | Runs the built-in SCSI test. |
| Apple Sound Chip | Runs the built-in Apple Sound Chip (ASC) test. |
| PRAM | Runs the built-in PRAM test. |
| RBV Controller | Runs the built-in RAM-based video controller (RBV) test. |
| Floppy Disk Controller Chip | Tests the floppy disk controller (SWIM or IWM) chip. Does not require a floppy drive to be connected. |
| FPU | Runs the built-in FPU test, or tests the on-board Motorola 68882 floating point unit, depending on the model. |
| PGC | Runs the built-in Parity Generator/Checker (PGC) test. |
| Egret Chip | Runs the built-in Egret chip test. |
| Sound Interrupts | Runs the built-in sound interrupts test. |
| CLUT DAC Chip | Runs the Color Lookup Table and Digital Analog Converter (CLUT DAC) chip test. |
| Ethernet Bit March Test | Performs a bit walk test on each of the SONIC Ethernet controller's registers. |
| Ethernet CAM DMA Test | Performs a test of the Content Addressable Memory of the SONIC Ethernet controller. |
| Ethernet Loopback Test | Performs a loopback test on the SONIC Ethernet controller. |
| Dynamic Bus Sizing Test | Tests the dynamic bus sizing feature of 68020/68030 processors. |
| Cache Card | Tests that the cache card speeds up memory reads. |
| ADB Device Query | Tests VIA 1 ↔ Apple Desktop Bus Transceiver communication by querying connected devices. |
| Check Burn-in Jumpers | Checks the status of burn-in jumpers, which can prevent a machine from chiming or booting. |

## Video Tests

Tests for machines with on-board video output.

| Test | Description |
|------|-------------|
| Video Controller Test | Verifies that the Direct Access Frame Buffer (DAFB) chip can be configured for video output. |
| Video Memory Test | Tests on-board and expansion VRAM. |
| Video Test Pattern (1-bit) | Writes a black and white test pattern to VRAM for built-in video. |
| Video Test Pattern (4-bit) | Writes a color test pattern to VRAM for built-in video. |

## Extra Tests

Additional hardware information.

| Test | Description |
|------|-------------|
| Query Logic Board | Query CPU and logic board features. |
| Scan NuBus Slots | Retrieves information about installed NuBus cards. |

## Utilities

Utilities for manual exploration and troubleshooting.

| Test | Description |
|------|-------------|
| Get Status | Queries the most recent diagnostic status. |
| Dump Memory | Retrieves the contents of memory between the starting and ending addresses. |
| Save Memory to File | Saves the contents of memory between the starting and ending addresses to a file. |
| Fill With Repeated Value | Fills memory between the starting and ending addresses with the repeating value. |
| Fill With Binary File | Fills memory beginning with the starting address with the contents of a file. |
| Run Code Snippet | Loads a custom code snippet from a binary file at the starting memory address and executes it. |

## Manual Tests

Parameterized memory tests — run on a custom address range instead of full memory.

| Test | Description |
|------|-------------|
| Data Bus - Range | Run the Data Bus Test for every 4-byte aligned address between the starting and ending addresses. |
| Mod3 RAM Test - Range | Run the Mod3 RAM Test on the range of memory between the starting and ending addresses. |
| Reverse Mod3 RAM Test - Range | Run the Reverse Mod3 RAM Test on the range of memory between the starting and ending addresses. |
| Extra RAM Test - Range | Run the Extra RAM Test on the range of memory between the starting and ending addresses. |

</div>
