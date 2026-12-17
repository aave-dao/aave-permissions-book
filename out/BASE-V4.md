# BASE 
## V4 
### Contracts upgradeability
| contract |upgradeable by |
|----------|----------|
|  [EQUITIES Hub](https://basescan.org/address/0xa4d5947Eb727A052bae69C593FfC84247EC9864E) |  V4 Security Council | |--------|--------|
|  [HubConfigurator](https://basescan.org/address/0x2Cd40DFF9f2F74e8765dA148102b6668A5e9778A) |  not upgradeable | |--------|--------|
|  [MAG7 Spoke](https://basescan.org/address/0x17905Db0e4A3514467539956c084180616AE7B8D) |  V4 Security Council | |--------|--------|
|  [SpokeConfigurator](https://basescan.org/address/0x0191B1Aa743c6B3C545119B5D56a0577D7f3a57F) |  not upgradeable | |--------|--------|
|  [TreasurySpoke](https://basescan.org/address/0x5F8d0102F5B51Fae6DE9d2F2561bda63Fb5Db674) |  V4 Security Council | |--------|--------|
|  [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) |  not upgradeable | |--------|--------|
|  [PoolAddressesProvider](https://basescan.org/address/0xe20fCBdBfFC4Dd138cE8b2E6FBb6CB49777ad64D) |  not upgradeable | |--------|--------|
|  [ACLManager](https://basescan.org/address/0x43955b0899Ab7232E3a454cf84AedD22Ad46FD33) |  not upgradeable | |--------|--------|

### TokenizationSpokes upgradeability
| contract |upgradeable by |
|----------|----------|
|  [EQUITIES USDC TokenizationSpoke](https://basescan.org/address/0x7081CE7EB1282c53CF38EA9B622f6269cb8FeFDc) |  V4 Security Council | |--------|--------|

### Actions type
| type |can be executed by |
|----------|----------|
|  adminsConfiguration |  Governance | |--------|--------|
|  protocolUpgradeablity |  Governance | |--------|--------|
|  updateRiskParameters |  Steward | |--------|--------|

### Contracts
| contract |proxyAdmin |modifier |permission owner |functions |
|----------|----------|----------|----------|----------|
|  [EQUITIES Hub](https://basescan.org/address/0xa4d5947Eb727A052bae69C593FfC84247EC9864E) |  [EQUITIES Hub ProxyAdmin](https://basescan.org/address/0xeb681e0cA77FA31b26D9C8FeCF8A7A7aE0512707) |  HUB_CONFIGURATOR_ROLE |  [HubConfigurator](https://basescan.org/address/0x2Cd40DFF9f2F74e8765dA148102b6668A5e9778A) |  addAsset, updateAssetConfig, addSpoke, updateSpokeConfig, setInterestRateData | |--------|--------|--------|--------|--------|
|  [EQUITIES Hub](https://basescan.org/address/0xa4d5947Eb727A052bae69C593FfC84247EC9864E) |  [EQUITIES Hub ProxyAdmin](https://basescan.org/address/0xeb681e0cA77FA31b26D9C8FeCF8A7A7aE0512707) |  HUB_FEE_MINTER_ROLE |   |  mintFeeShares | |--------|--------|--------|--------|--------|
|  [EQUITIES Hub](https://basescan.org/address/0xa4d5947Eb727A052bae69C593FfC84247EC9864E) |  [EQUITIES Hub ProxyAdmin](https://basescan.org/address/0xeb681e0cA77FA31b26D9C8FeCF8A7A7aE0512707) |  HUB_DEFICIT_ELIMINATOR_ROLE |   |  eliminateDeficit | |--------|--------|--------|--------|--------|
|  [HubConfigurator](https://basescan.org/address/0x2Cd40DFF9f2F74e8765dA148102b6668A5e9778A) |  - |  HUB_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://basescan.org/address/0xA9D9923A1ADC1200771aaaA38CFeD6A5b8483d70), [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a), [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) |  addAsset, addAssetWithDecimals, updateLiquidityFee, updateFeeReceiver, updateFeeConfig, updateInterestRateStrategy, updateReinvestmentController, resetAssetCaps, deactivateAsset, haltAsset, addSpoke, addSpokeToAssets, updateSpokeActive, updateSpokeHalted, updateSpokeAddCap, updateSpokeDrawCap, updateSpokeRiskPremiumThreshold, updateSpokeCaps, deactivateSpoke, haltSpoke, resetSpokeCaps, updateInterestRateData | |--------|--------|--------|--------|--------|
|  [MAG7 Spoke](https://basescan.org/address/0x17905Db0e4A3514467539956c084180616AE7B8D) |  [MAG7 Spoke ProxyAdmin](https://basescan.org/address/0x45eb3a4CAE1E8f74f03E08B6aC45f68a3A518ba4) |  SPOKE_CONFIGURATOR_ROLE |  [SpokeConfigurator](https://basescan.org/address/0x0191B1Aa743c6B3C545119B5D56a0577D7f3a57F) |  updateLiquidationConfig, addReserve, updateReserveConfig, updateDynamicReserveConfig, addDynamicReserveConfig, updatePositionManager, updateReservePriceSource | |--------|--------|--------|--------|--------|
|  [MAG7 Spoke](https://basescan.org/address/0x17905Db0e4A3514467539956c084180616AE7B8D) |  [MAG7 Spoke ProxyAdmin](https://basescan.org/address/0x45eb3a4CAE1E8f74f03E08B6aC45f68a3A518ba4) |  SPOKE_USER_POSITION_UPDATER_ROLE |   |  updateUserDynamicConfig, updateUserRiskPremium | |--------|--------|--------|--------|--------|
|  [SpokeConfigurator](https://basescan.org/address/0x0191B1Aa743c6B3C545119B5D56a0577D7f3a57F) |  - |  SPOKE_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://basescan.org/address/0xA9D9923A1ADC1200771aaaA38CFeD6A5b8483d70), [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f), [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9), [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) |  updateReservePriceSource, updateLiquidationTargetHealthFactor, updateHealthFactorForMaxBonus, updateLiquidationBonusFactor, updateLiquidationConfig, addReserve, updatePaused, updateFrozen, updateBorrowable, updateReceiveSharesEnabled, updateCollateralRisk, addCollateralFactor, updateCollateralFactor, addMaxLiquidationBonus, updateMaxLiquidationBonus, addLiquidationFee, updateLiquidationFee, addDynamicReserveConfig, updateDynamicReserveConfig, pauseAllReserves, freezeAllReserves, pauseReserve, freezeReserve, updatePositionManager | |--------|--------|--------|--------|--------|
|  [TreasurySpoke](https://basescan.org/address/0x5F8d0102F5B51Fae6DE9d2F2561bda63Fb5Db674) |  [TreasurySpoke ProxyAdmin](https://basescan.org/address/0x14d27703A0dA83260BB54B7F14314B2914Be7C47) |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  supply, supplySkimmed, withdraw, transfer | |--------|--------|--------|--------|--------|
|  [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) |  - |  onlyOwner |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) |  setConfig, setAddressRestricted | |--------|--------|--------|--------|--------|
|  [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) |  - |  onlyRiskCouncil |  [Risk Council](https://basescan.org/address/0xfbeB4AcB31340bA4de9C87B11dfBf7e2bc8C0bF1) |  updateHubAssetIRs, updateHubSpokeCaps, updateReserveConfigs, updateDynamicReserveConfigs, addDynamicReserveConfigs, updateSpokeLiquidationConfigs, updateLstPriceCaps, updateStablePriceCaps, updatePendleDiscountRates | |--------|--------|--------|--------|--------|
|  [PoolAddressesProvider](https://basescan.org/address/0xe20fCBdBfFC4Dd138cE8b2E6FBb6CB49777ad64D) |  - |  onlyOwner |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) |  setMarketId, setAddress, setAddressAsProxy, setPoolImpl, setPoolConfiguratorImpl, setPriceOracle, setACLManager, setACLAdmin, setPriceOracleSentinel, setPoolDataProvider | |--------|--------|--------|--------|--------|
|  [ACLManager](https://basescan.org/address/0x43955b0899Ab7232E3a454cf84AedD22Ad46FD33) |  - |  onlyRole |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) |  setRoleAdmin | |--------|--------|--------|--------|--------|

### PositionManagers Contracts
| contract |proxyAdmin |modifier |permission owner |functions |
|----------|----------|----------|----------|----------|
|  [GIVER POSITION MANAGER](https://basescan.org/address/0x9E81c2fDE4E34CAB3AB1667ca3c932dBAED95F08) |  - |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  registerSpoke, renouncePositionManagerRole | |--------|--------|--------|--------|--------|
|  [TAKER POSITION MANAGER](https://basescan.org/address/0x8481204E528735aF2F3391AD98f36E757A56D695) |  - |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  registerSpoke | |--------|--------|--------|--------|--------|
|  [CONFIG POSITION MANAGER](https://basescan.org/address/0xe90F830bEe4b190B4910e146908437075b0BDaaF) |  - |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  registerSpoke | |--------|--------|--------|--------|--------|
|  [NATIVE TOKEN GATEWAY](https://basescan.org/address/0xdFC11f7037Ba11D9cC29A822844f5dC19C42B70d) |  - |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  registerSpoke, renouncePositionManagerRole | |--------|--------|--------|--------|--------|
|  [SIGNATURE GATEWAY](https://basescan.org/address/0x5d488d3EAAa86DDb6D4f834FC34938054eC505A7) |  - |  onlyOwner |  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  registerSpoke, renouncePositionManagerRole | |--------|--------|--------|--------|--------|

### Spoke PositionManagers
| spoke |active position managers |
|----------|----------|
|  [MAG7 Spoke](https://basescan.org/address/0x17905Db0e4A3514467539956c084180616AE7B8D) |  [GIVER POSITION MANAGER](https://basescan.org/address/0x9E81c2fDE4E34CAB3AB1667ca3c932dBAED95F08), [TAKER POSITION MANAGER](https://basescan.org/address/0x8481204E528735aF2F3391AD98f36E757A56D695), [CONFIG POSITION MANAGER](https://basescan.org/address/0xe90F830bEe4b190B4910e146908437075b0BDaaF), [NATIVE TOKEN GATEWAY](https://basescan.org/address/0xdFC11f7037Ba11D9cC29A822844f5dC19C42B70d), [SIGNATURE GATEWAY](https://basescan.org/address/0x5d488d3EAAa86DDb6D4f834FC34938054eC505A7) | |--------|--------|

### Guardians 
| Guardian |Threshold |Address |Owners |
|----------|----------|----------|----------|
|  [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  5/8 |  0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9 |  [0x606dC57cd166643760E049609bfd1D8a698D3bAc](https://basescan.org/address/0x606dC57cd166643760E049609bfd1D8a698D3bAc), [0x76c82c2cB7C5dB3B053A251F3281081C6EC40FDF](https://basescan.org/address/0x76c82c2cB7C5dB3B053A251F3281081C6EC40FDF), [0x9AB4e51a7cd8cE1279D9dbfA01Ad61367C3e3749](https://basescan.org/address/0x9AB4e51a7cd8cE1279D9dbfA01Ad61367C3e3749), [0xc0A15667D6c63ac2CBFCAf5ABbFA0639018B2065](https://basescan.org/address/0xc0A15667D6c63ac2CBFCAf5ABbFA0639018B2065), [0x437B97618dFB8c8B1f403Bd2E9436730f0f9D884](https://basescan.org/address/0x437B97618dFB8c8B1f403Bd2E9436730f0f9D884), [0x75C26ED4D9c5D331665766394D933E12f8597a55](https://basescan.org/address/0x75C26ED4D9c5D331665766394D933E12f8597a55), [0xbf113Fa52454A94185b65e6f2E818B7f178f937a](https://basescan.org/address/0xbf113Fa52454A94185b65e6f2E818B7f178f937a), [0x6F0A37801E9dC215AA70117553B5501e65FEea0C](https://basescan.org/address/0x6F0A37801E9dC215AA70117553B5501e65FEea0C) | |--------|--------|--------|--------|
|  [Risk Council](https://basescan.org/address/0xfbeB4AcB31340bA4de9C87B11dfBf7e2bc8C0bF1) |  2/2 |  0xfbeB4AcB31340bA4de9C87B11dfBf7e2bc8C0bF1 |  [0x2B99790c35a401be873FA7Eb514D9220736BB1cA](https://basescan.org/address/0x2B99790c35a401be873FA7Eb514D9220736BB1cA), [0xb291232F480F41c75802C4a60F1D2AC03404Afef](https://basescan.org/address/0xb291232F480F41c75802C4a60F1D2AC03404Afef) | |--------|--------|--------|--------|

### Admins
| Role |Contract |
|----------|----------|
|  DEFAULT_ADMIN |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) | |--------|--------|
|  POOL_ADMIN |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) | |--------|--------|
|  EMERGENCY_ADMIN |  [Aave Protocol Guardian Base](https://basescan.org/address/0x56C1a4b54921DEA9A344967a8693C7E661D72968) | |--------|--------|
|  ASSET_LISTING_ADMIN |  [0x4B09DAEAe857b93c9103392028294F0602C5fD5b](https://basescan.org/address/0x4B09DAEAe857b93c9103392028294F0602C5fD5b) | |--------|--------|
|  FLASH_BORROWER |  [0xab515542d621574f9b5212d50593cD0C07e641bD](https://basescan.org/address/0xab515542d621574f9b5212d50593cD0C07e641bD), [0xA672e882aCBB96486393D43E0efdab5EBEbDDC1d](https://basescan.org/address/0xA672e882aCBB96486393D43E0efdab5EBEbDDC1d), [0x15E2F06138aed58ca2A6AfB5A1333bBC5f728f80](https://basescan.org/address/0x15E2F06138aed58ca2A6AfB5A1333bBC5f728f80), [0xbA5F6A0D2AC21a3feC7a6C40FACd23407AA84663](https://basescan.org/address/0xbA5F6A0D2AC21a3feC7a6C40FACd23407AA84663), [0xC1E02884AF4A283cA25ab63C45360d220d69DA52](https://basescan.org/address/0xC1E02884AF4A283cA25ab63C45360d220d69DA52), [0x1c980456751AE40315Ff73CaaC0843Be643321Be](https://basescan.org/address/0x1c980456751AE40315Ff73CaaC0843Be643321Be), [0xeDE61eefa4850b459E3B09Fe6d8d371480D6fF00](https://basescan.org/address/0xeDE61eefa4850b459E3B09Fe6d8d371480D6fF00), [0x53a4716a8f7DBC9543ebf9cd711952033cC64d43](https://basescan.org/address/0x53a4716a8f7DBC9543ebf9cd711952033cC64d43), [0xd2f23773bF5e2d59F6bB925c2232F6e83f3f79e0](https://basescan.org/address/0xd2f23773bF5e2d59F6bB925c2232F6e83f3f79e0), [0x9e0501537723c71250307F5B1A8eE60e167D21C9](https://basescan.org/address/0x9e0501537723c71250307F5B1A8eE60e167D21C9), [0xCAF08BF08D0c87e2c74dd9EBEC9C776037bD7e8E](https://basescan.org/address/0xCAF08BF08D0c87e2c74dd9EBEC9C776037bD7e8E), [0x352423e2fA5D5c99343d371C9e3bC56C87723Cc7](https://basescan.org/address/0x352423e2fA5D5c99343d371C9e3bC56C87723Cc7), [0xD2CC30cB0e77B80a34b879ccB6da67799e4ecD83](https://basescan.org/address/0xD2CC30cB0e77B80a34b879ccB6da67799e4ecD83), [0x0C6F0D008B5Ee6CdFbb8BF1CFB0148052e96ac14](https://basescan.org/address/0x0C6F0D008B5Ee6CdFbb8BF1CFB0148052e96ac14), [0x11f6eD2d31f531eeb82400b8215a13B6dF040D56](https://basescan.org/address/0x11f6eD2d31f531eeb82400b8215a13B6dF040D56) | |--------|--------|
|  RISK_ADMIN |  [Base Gho Aave Steward](https://basescan.org/address/0xC5BcC58BE6172769ca1a78B8A45752E3C5059c39), [Manual AGRS](https://basescan.org/address/0x494bcfd3937aBdebEF3D2c2eae1CE8A2Fb629032), [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) | |--------|--------|

### AccessManager Roles
| Role |Contract |
|----------|----------|
|  ACCESS_MANAGER_DEFAULT_ADMIN |  [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a), [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9), [V4 Security Council Executor](https://basescan.org/address/0xA9D9923A1ADC1200771aaaA38CFeD6A5b8483d70) | |--------|--------|
|  HUB_DOMAIN_ADMIN_ROLE |   | |--------|--------|
|  HUB_CONFIGURATOR_ROLE |  [HubConfigurator](https://basescan.org/address/0x2Cd40DFF9f2F74e8765dA148102b6668A5e9778A) | |--------|--------|
|  HUB_FEE_MINTER_ROLE |   | |--------|--------|
|  HUB_DEFICIT_ELIMINATOR_ROLE |   | |--------|--------|
|  HUB_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://basescan.org/address/0xA9D9923A1ADC1200771aaaA38CFeD6A5b8483d70), [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a), [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f) | |--------|--------|
|  SPOKE_DOMAIN_ADMIN_ROLE |   | |--------|--------|
|  SPOKE_CONFIGURATOR_ROLE |  [SpokeConfigurator](https://basescan.org/address/0x0191B1Aa743c6B3C545119B5D56a0577D7f3a57F) | |--------|--------|
|  SPOKE_USER_POSITION_UPDATER_ROLE |   | |--------|--------|
|  SPOKE_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://basescan.org/address/0xA9D9923A1ADC1200771aaaA38CFeD6A5b8483d70), [Manual AGRS](https://basescan.org/address/0x577dD4c67d4c7278CdF3bC03aE9a391C4C72DB4f), [V4 Security Council](https://basescan.org/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9), [Executor_lvl1](https://basescan.org/address/0x9390B1735def18560c509E2d0bc090E9d6BA257a) | |--------|--------|

