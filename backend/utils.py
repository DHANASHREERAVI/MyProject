import hashlib, json, os
from pymongo import MongoClient
import ipfshttpclient

client = MongoClient("mongodb://localhost:27017/")
db = client["auth_project"]
certs = db["certificates"]

ipfs = ipfshttpclient.connect()  # requires IPFS daemon running

def sha256_hash(file_data):
    return hashlib.sha256(file_data).hexdigest()

def process_certificate(file):
    data = file.read()
    hash_val = sha256_hash(data)

    res = ipfs.add_bytes(data)
    cid = res

    record = {
        "hash": hash_val,
        "ipfs_cid": cid,
        "status": "valid"
    }
    certs.insert_one(record)

    # Call Fabric smart contract (stubbed for now)
    tx_id = "fabric_tx_mock"

    return {"hash": hash_val, "ipfs_cid": cid, "tx_id": tx_id}

def verify_certificate(file):
    data = file.read()
    hash_val = sha256_hash(data)

    record = certs.find_one({"hash": hash_val})
    if record:
        return {"status": "valid", "ipfs_cid": record["ipfs_cid"]}
    return {"status": "invalid"}
