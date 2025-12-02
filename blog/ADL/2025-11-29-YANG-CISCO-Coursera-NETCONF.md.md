---
title: "NETCONF & RESTCONF lesson"
description: "NETCONF & RESTCONF lesson"
authors: [cafekrem]
tags: [ADL, YANG, WIP,NETCONF,RESTCONF]
date: 2025-11-29
image: https://github.com/CafeKrem.png
---

<!-- truncate -->

# NETCONF & RESTCONF

RESTCONG and NETCONF use YANG

## NESTCONF 

NETCONF is based on XML for data exchange.

2 type of data : 
- configurable data ( read and write )
- state data (read only )

![alt text](image-2.png)

NETCONF is built on SSH/TCP/IP. 
NETCOF use RPC 

NETCONF put request into a candidate area then when send a copy it will go to running datastorage. 
![alt text](image-3.png)

NETCONF initial start 

![alt text](image-5.png)

### ncclient 

python NETCONF lib

## RESTCONF

NETCONF REST API  = RESTCONF

so it's built on HTTP(s) trasnport XML or JSON. 

header
	

header

GET    
	

Retrieves data from a resource (config/operational)    

POST    
	

Creates a configuration data resource    

PUT    
	

Creates or replaces a configuration data resource    

PATCH    
	

Merges configuration data with target resource    

DELETE    
	

Deletes a configuration data resource    