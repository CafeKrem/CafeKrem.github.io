---
title: "CISCO coursera YANG lesson"
description: CISCO coursera YANG lesson
authors: [cafekrem]
tags: [ADL, YANG, WIP]
date: 2025-11-29
image: https://github.com/CafeKrem.png
---


<!-- truncate -->

## RFC

- 6020 : YANG definition

# Notes on YANG based on CISCO coursera MOOC



YANG is describe a "YANG data model language"

YANG talk with NETCONF and RESCONF protocols

YANG provide a standard approch for accesing and retriveing data on network devices.

NETCONF is a network management protocol and RESTCONF a configuration protocols.

YANG describe what :
* can be configure on a device
* monitor on device
* admin action that can be executed on a device

YANG doesn't define trasport it's transporter by other protocols.
![alt text](image-1.png)

YANG can be use to describe configuration

## YANG data strucutures 

![Schema YANG META MODEL](YANGMM.png)

### YANG leaf 

leaf is a YANG node that cannot have child. leaf have value 
```YANG
leaf hostname {
    type string;
    mandatory true;
    config true;
    description "Hostnane for the network devices";
}
```

### leaf-list 

leaf-list is a collection of items having the same type.
```YANG
leaf-list vlans {
    type uint16 {
        tailf:info "WORD;;VLAN IDs of the allowed VLANs when this port is in trunking mode";
    }
}
```

### Container 

a YANG container contains nodes. Containers cannot have values. Organization orbject.

```YANG
container system {
    container services {
        container snmp {
            presence "enables SNMP";
            description "SNMP service specific configuration";
        }
    }
}
```

### list

list contains multiple leafs.

```YANG
list vlan {
    key "id";
    leaf id {
        type itn; 
        range 1..4094;
    }
    leaf name type string;
}
```


### YANG types 

#### Built in 

builtin define in [RFC 6020 4.2.4](https://www.rfc-editor.org/rfc/rfc6020#section-4.2.4)

| Name                | Description                                    |
| ------------------- | ---------------------------------------------- |
| binary              | Any binary data                                |
| bits                | A set of bits or flags                         |
| boolean             | `"true"` or `"false"`                          |
| decimal64           | 64-bit signed decimal number (fixed-point)     |
| empty               | A leaf that does not have any value            |
| enumeration         | Enumerated strings (set of named alternatives) |
| identityref         | A reference to an abstract identity            |
| instance-identifier | Reference to a data tree node                  |
| int8                | 8-bit signed integer                           |
| int16               | 16-bit signed integer                          |
| int32               | 32-bit signed integer                          |
| int64               | 64-bit signed integer                          |
| leafref             | A reference to a leaf instance                 |
| string              | Human-readable string (Unicode)                |
| uint8               | 8-bit unsigned integer                         |
| uint16              | 16-bit unsigned integer                        |
| uint32              | 32-bit unsigned integer                        |
| uint64              | 64-bit unsigned integer                        |
| union               | Choice of member types                         |

### typedef 

typedef could be use like in C to define derived type. For example takken from the RFC 6020 4.2.5 : 

```
typedef percent {
         type uint8 {
             range "0 .. 100";
         }
         description "Percentage";
     }

```

### Commun derived / typedef type 

https://www.rfc-editor.org/rfc/rfc6991

| YANG type             | Equivalent SMIv2 type (module) |
| --------------------- | ------------------------------ |
| counter32             | Counter32 (SNMPv2-SMI)         |
| zero-based-counter32  | ZeroBasedCounter32 (RMON2-MIB) |
| counter64             | Counter64 (SNMPv2-SMI)         |
| zero-based-counter64  | ZeroBasedCounter64 (HCNUM-TC)  |
| gauge32               | Gauge32 (SNMPv2-SMI)           |
| gauge64               | CounterBasedGauge64 (HCNUM-TC) |
| object-identifier     | –                              |
| object-identifier-128 | OBJECT IDENTIFIER              |
| yang-identifier       | –                              |
| date-and-time         | –                              |
| timeticks             | TimeTicks (SNMPv2-SMI)         |
| timestamp             | TimeStamp (SNMPv2-TC)          |
| phys-address          | PhysAddress (SNMPv2-TC)        |
| mac-address           | MacAddress (SNMPv2-TC)         |
| xpath1.0              | –                              |
| hex-string            | –                              |
| uuid                  | –                              |
| dotted-quad           | –                              |

## Type of YANG models 

- Standard definition 
  - IETF
  - ITU
  - OpenConfig
- Cisco
  - Cisco Common
    - Cisco definition
  - Ciso platform specific

Cisco provide more details specification of their home made product

## YANG operation 

In yang we can define operation signature ( input and output ) as follow :

```
rpc activate-software-image {
       input {
         leaf image-name {
           type string;
         }
       }
       output {
         leaf status {
           type string;
         }
       }
     }
```

Operation could be tied to a list data node :

```
   list interface {
       key "name";

       leaf name {
         type string;
       }

       action ping {
         input {
           leaf destination {
             type inet:ip-address;
           }
         }
         output {
           leaf packet-loss {
             type uint8;
           }
         }
       }
     }
```