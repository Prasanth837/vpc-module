{
  "azs_info": {
    "sensitive": false,
    "type": [
      "object",
      {
        "all_availability_zones": "bool",
        "exclude_names": [
          "set",
          "string"
        ],
        "exclude_zone_ids": [
          "set",
          "string"
        ],
        "filter": [
          "set",
          [
            "object",
            {
              "name": "string",
              "values": [
                "set",
                "string"
              ]
            }
          ]
        ],
        "group_names": [
          "set",
          "string"
        ],
        "id": "string",
        "names": [
          "list",
          "string"
        ],
        "region": "string",
        "state": "string",
        "timeouts": [
          "object",
          {
            "read": "string"
          }
        ],
        "zone_ids": [
          "list",
          "string"
        ]
      }
    ],
    "value": {
      "all_availability_zones": null,
      "exclude_names": null,
      "exclude_zone_ids": null,
      "filter": null,
      "group_names": [
        "us-east-1-zg-1"
      ],
      "id": "us-east-1",
      "names": [
        "us-east-1a",
        "us-east-1b",
        "us-east-1c",
        "us-east-1d",
        "us-east-1e",
        "us-east-1f"
      ],
      "region": "us-east-1",
      "state": "available",
      "timeouts": null,
      "zone_ids": [
        "use1-az1",
        "use1-az2",
        "use1-az4",
        "use1-az6",
        "use1-az3",
        "use1-az5"
      ]
    }
  }
}
