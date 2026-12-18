# TEMPO 
## V4 
### Contracts upgradeability
| contract |upgradeable by |
|----------|----------|
|  [CORE Hub](https://explore.tempo.xyz/address/0x75c61FC40bB17f74008ae035996842Fa734228bC) |  V4 Security Council | |--------|--------|
|  [HubConfigurator](https://explore.tempo.xyz/address/0xBc4aF653F60Ca0be24AcB34A8738dFeA65c4d55E) |  not upgradeable | |--------|--------|
|  [MAIN Spoke](https://explore.tempo.xyz/address/0x4BD03a51f49E67eD111Fa4BE31c0a3896296ae12) |  V4 Security Council | |--------|--------|
|  [SpokeConfigurator](https://explore.tempo.xyz/address/0x5c3ffB984c2eea678E0457f9F1403B8052caBb69) |  not upgradeable | |--------|--------|
|  [TreasurySpoke](https://explore.tempo.xyz/address/0xC80fdca153c7f09f4599a584847299BADc29859F) |  V4 Security Council | |--------|--------|
|  [Manual AGRS](https://explore.tempo.xyz/address/0x2Ce400703dAcc37b7edFA99D228b8E70a4d3831B) |  not upgradeable | |--------|--------|
|  [PoolAddressesProvider](https://explore.tempo.xyz/address/0x1847569b129f6f494E9Af445128601B084150834) |  not upgradeable | |--------|--------|
|  [ACLManager](https://explore.tempo.xyz/address/0xeD1706A278980ea6d12c2415cA2Fd538351a80F7) |  not upgradeable | |--------|--------|

### TokenizationSpokes upgradeability
| contract |upgradeable by |
|----------|----------|
|  [CORE OUSD TokenizationSpoke](https://explore.tempo.xyz/address/0x9970c662ebfffE0A1c765071739D839979F9FB1F) |  V4 Security Council | |--------|--------|

### Actions type
| type |can be executed by |
|----------|----------|
|  adminsConfiguration |  Multi-sig | |--------|--------|
|  protocolUpgradeablity |  Multi-sig | |--------|--------|
|  updateRiskParameters |  Steward | |--------|--------|

### Contracts
| contract |proxyAdmin |modifier |permission owner |functions |
|----------|----------|----------|----------|----------|
|  [CORE Hub](https://explore.tempo.xyz/address/0x75c61FC40bB17f74008ae035996842Fa734228bC) |  [CORE Hub ProxyAdmin](https://explore.tempo.xyz/address/0xb124dF8c7c10664294D453574EB890ac5A567EA9) |  HUB_CONFIGURATOR_ROLE |  [HubConfigurator](https://explore.tempo.xyz/address/0xBc4aF653F60Ca0be24AcB34A8738dFeA65c4d55E), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  addAsset, updateAssetConfig, addSpoke, updateSpokeConfig, setInterestRateData | |--------|--------|--------|--------|--------|
|  [CORE Hub](https://explore.tempo.xyz/address/0x75c61FC40bB17f74008ae035996842Fa734228bC) |  [CORE Hub ProxyAdmin](https://explore.tempo.xyz/address/0xb124dF8c7c10664294D453574EB890ac5A567EA9) |  HUB_FEE_MINTER_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  mintFeeShares | |--------|--------|--------|--------|--------|
|  [CORE Hub](https://explore.tempo.xyz/address/0x75c61FC40bB17f74008ae035996842Fa734228bC) |  [CORE Hub ProxyAdmin](https://explore.tempo.xyz/address/0xb124dF8c7c10664294D453574EB890ac5A567EA9) |  HUB_DEFICIT_ELIMINATOR_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  eliminateDeficit | |--------|--------|--------|--------|--------|
|  [HubConfigurator](https://explore.tempo.xyz/address/0xBc4aF653F60Ca0be24AcB34A8738dFeA65c4d55E) |  - |  HUB_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429) |  addAsset, addAssetWithDecimals, updateLiquidityFee, updateFeeReceiver, updateFeeConfig, updateInterestRateStrategy, updateReinvestmentController, resetAssetCaps, deactivateAsset, haltAsset, addSpoke, addSpokeToAssets, updateSpokeActive, updateSpokeHalted, updateSpokeAddCap, updateSpokeDrawCap, updateSpokeRiskPremiumThreshold, updateSpokeCaps, deactivateSpoke, haltSpoke, resetSpokeCaps, updateInterestRateData | |--------|--------|--------|--------|--------|
|  [MAIN Spoke](https://explore.tempo.xyz/address/0x4BD03a51f49E67eD111Fa4BE31c0a3896296ae12) |  [MAIN Spoke ProxyAdmin](https://explore.tempo.xyz/address/0x6Fd95b697d44E31979d1fB4f9f8F4C5729556297) |  SPOKE_CONFIGURATOR_ROLE |  [SpokeConfigurator](https://explore.tempo.xyz/address/0x5c3ffB984c2eea678E0457f9F1403B8052caBb69), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  updateLiquidationConfig, addReserve, updateReserveConfig, updateDynamicReserveConfig, addDynamicReserveConfig, updatePositionManager, updateReservePriceSource | |--------|--------|--------|--------|--------|
|  [MAIN Spoke](https://explore.tempo.xyz/address/0x4BD03a51f49E67eD111Fa4BE31c0a3896296ae12) |  [MAIN Spoke ProxyAdmin](https://explore.tempo.xyz/address/0x6Fd95b697d44E31979d1fB4f9f8F4C5729556297) |  SPOKE_USER_POSITION_UPDATER_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  updateUserDynamicConfig, updateUserRiskPremium | |--------|--------|--------|--------|--------|
|  [SpokeConfigurator](https://explore.tempo.xyz/address/0x5c3ffB984c2eea678E0457f9F1403B8052caBb69) |  - |  SPOKE_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  updateReservePriceSource, updateLiquidationTargetHealthFactor, updateHealthFactorForMaxBonus, updateLiquidationBonusFactor, updateLiquidationConfig, addReserve, updatePaused, updateFrozen, updateBorrowable, updateReceiveSharesEnabled, updateCollateralRisk, addCollateralFactor, updateCollateralFactor, addMaxLiquidationBonus, updateMaxLiquidationBonus, addLiquidationFee, updateLiquidationFee, addDynamicReserveConfig, updateDynamicReserveConfig, pauseAllReserves, freezeAllReserves, pauseReserve, freezeReserve, updatePositionManager | |--------|--------|--------|--------|--------|
|  [TreasurySpoke](https://explore.tempo.xyz/address/0xC80fdca153c7f09f4599a584847299BADc29859F) |  [TreasurySpoke ProxyAdmin](https://explore.tempo.xyz/address/0x4cF54875c781eCb1A68E069C88Bc158118020b0f) |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  supply, supplySkimmed, withdraw, transfer | |--------|--------|--------|--------|--------|
|  [TreasurySpoke](https://explore.tempo.xyz/address/0xC80fdca153c7f09f4599a584847299BADc29859F) |  [TreasurySpoke ProxyAdmin](https://explore.tempo.xyz/address/0x4cF54875c781eCb1A68E069C88Bc158118020b0f) |  pendingOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  acceptOwnership | |--------|--------|--------|--------|--------|
|  [Manual AGRS](https://explore.tempo.xyz/address/0x2Ce400703dAcc37b7edFA99D228b8E70a4d3831B) |  - |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  setConfig, setAddressRestricted | |--------|--------|--------|--------|--------|
|  [Manual AGRS](https://explore.tempo.xyz/address/0x2Ce400703dAcc37b7edFA99D228b8E70a4d3831B) |  - |  onlyRiskCouncil |  [Risk Council](https://explore.tempo.xyz/address/0x2D076d4715b34DB795F9E0F3440DBB8a40177a6B) |  updateHubAssetIRs, updateHubSpokeCaps, updateReserveConfigs, updateDynamicReserveConfigs, addDynamicReserveConfigs, updateSpokeLiquidationConfigs, updateLstPriceCaps, updateStablePriceCaps, updatePendleDiscountRates | |--------|--------|--------|--------|--------|
|  [Manual AGRS](https://explore.tempo.xyz/address/0x2Ce400703dAcc37b7edFA99D228b8E70a4d3831B) |  - |  pendingOwner |  [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429) |  acceptOwnership | |--------|--------|--------|--------|--------|
|  [PoolAddressesProvider](https://explore.tempo.xyz/address/0x1847569b129f6f494E9Af445128601B084150834) |  - |  onlyOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  setMarketId, setAddress, setAddressAsProxy, setPoolImpl, setPoolConfiguratorImpl, setPriceOracle, setACLManager, setACLAdmin, setPriceOracleSentinel, setPoolDataProvider | |--------|--------|--------|--------|--------|
|  [ACLManager](https://explore.tempo.xyz/address/0xeD1706A278980ea6d12c2415cA2Fd538351a80F7) |  - |  onlyRole |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  setRoleAdmin | |--------|--------|--------|--------|--------|

### PositionManagers Contracts
| contract |proxyAdmin |modifier |permission owner |functions |
|----------|----------|----------|----------|----------|
|  [GIVER POSITION MANAGER](https://explore.tempo.xyz/address/0x8Cfa9d40A4C9CfdfF65ae3778B042594b1cbCDD0) |  - |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  registerSpoke, renouncePositionManagerRole | |--------|--------|--------|--------|--------|
|  [GIVER POSITION MANAGER](https://explore.tempo.xyz/address/0x8Cfa9d40A4C9CfdfF65ae3778B042594b1cbCDD0) |  - |  pendingOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  acceptOwnership | |--------|--------|--------|--------|--------|
|  [TAKER POSITION MANAGER](https://explore.tempo.xyz/address/0x5fD307C0B29cf3AF8d5173Ab6f30E5a67aF1ffCB) |  - |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  registerSpoke | |--------|--------|--------|--------|--------|
|  [TAKER POSITION MANAGER](https://explore.tempo.xyz/address/0x5fD307C0B29cf3AF8d5173Ab6f30E5a67aF1ffCB) |  - |  pendingOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  acceptOwnership | |--------|--------|--------|--------|--------|
|  [CONFIG POSITION MANAGER](https://explore.tempo.xyz/address/0x68e27377d6C09DE95C8334Fd447357a5685A9304) |  - |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  registerSpoke | |--------|--------|--------|--------|--------|
|  [CONFIG POSITION MANAGER](https://explore.tempo.xyz/address/0x68e27377d6C09DE95C8334Fd447357a5685A9304) |  - |  pendingOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  acceptOwnership | |--------|--------|--------|--------|--------|
|  [SIGNATURE GATEWAY](https://explore.tempo.xyz/address/0xAFF381A71495dF64bFa64E4043E2e2c9C85EC4C4) |  - |  onlyOwner |  [0x26D595DdDbAd81Bf976eF6f24686a12A800b141F](https://explore.tempo.xyz/address/0x26D595DdDbAd81Bf976eF6f24686a12A800b141F) |  registerSpoke, renouncePositionManagerRole | |--------|--------|--------|--------|--------|
|  [SIGNATURE GATEWAY](https://explore.tempo.xyz/address/0xAFF381A71495dF64bFa64E4043E2e2c9C85EC4C4) |  - |  pendingOwner |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  acceptOwnership | |--------|--------|--------|--------|--------|

### Spoke PositionManagers
| spoke |active position managers |
|----------|----------|
|  [MAIN Spoke](https://explore.tempo.xyz/address/0x4BD03a51f49E67eD111Fa4BE31c0a3896296ae12) |  [GIVER POSITION MANAGER](https://explore.tempo.xyz/address/0x8Cfa9d40A4C9CfdfF65ae3778B042594b1cbCDD0), [TAKER POSITION MANAGER](https://explore.tempo.xyz/address/0x5fD307C0B29cf3AF8d5173Ab6f30E5a67aF1ffCB), [CONFIG POSITION MANAGER](https://explore.tempo.xyz/address/0x68e27377d6C09DE95C8334Fd447357a5685A9304), [SIGNATURE GATEWAY](https://explore.tempo.xyz/address/0xAFF381A71495dF64bFa64E4043E2e2c9C85EC4C4) | |--------|--------|

### Guardians 
| Guardian |Threshold |Address |Owners |
|----------|----------|----------|----------|
|  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) |  5/8 |  0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9 |  [0x606dC57cd166643760E049609bfd1D8a698D3bAc](https://explore.tempo.xyz/address/0x606dC57cd166643760E049609bfd1D8a698D3bAc), [0x76c82c2cB7C5dB3B053A251F3281081C6EC40FDF](https://explore.tempo.xyz/address/0x76c82c2cB7C5dB3B053A251F3281081C6EC40FDF), [0x9AB4e51a7cd8cE1279D9dbfA01Ad61367C3e3749](https://explore.tempo.xyz/address/0x9AB4e51a7cd8cE1279D9dbfA01Ad61367C3e3749), [0xc0A15667D6c63ac2CBFCAf5ABbFA0639018B2065](https://explore.tempo.xyz/address/0xc0A15667D6c63ac2CBFCAf5ABbFA0639018B2065), [0x437B97618dFB8c8B1f403Bd2E9436730f0f9D884](https://explore.tempo.xyz/address/0x437B97618dFB8c8B1f403Bd2E9436730f0f9D884), [0x75C26ED4D9c5D331665766394D933E12f8597a55](https://explore.tempo.xyz/address/0x75C26ED4D9c5D331665766394D933E12f8597a55), [0xbf113Fa52454A94185b65e6f2E818B7f178f937a](https://explore.tempo.xyz/address/0xbf113Fa52454A94185b65e6f2E818B7f178f937a), [0x6F0A37801E9dC215AA70117553B5501e65FEea0C](https://explore.tempo.xyz/address/0x6F0A37801E9dC215AA70117553B5501e65FEea0C) | |--------|--------|--------|--------|
|  [Risk Council](https://explore.tempo.xyz/address/0x2D076d4715b34DB795F9E0F3440DBB8a40177a6B) |  2/2 |  0x2D076d4715b34DB795F9E0F3440DBB8a40177a6B |  [0x2B99790c35a401be873FA7Eb514D9220736BB1cA](https://explore.tempo.xyz/address/0x2B99790c35a401be873FA7Eb514D9220736BB1cA), [0xb291232F480F41c75802C4a60F1D2AC03404Afef](https://explore.tempo.xyz/address/0xb291232F480F41c75802C4a60F1D2AC03404Afef) | |--------|--------|--------|--------|

### Admins
| Role |Contract |
|----------|----------|
|  DEFAULT_ADMIN |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  ASSET_LISTING_ADMIN |   | |--------|--------|
|  EMERGENCY_ADMIN |   | |--------|--------|
|  FLASH_BORROWER |   | |--------|--------|
|  POOL_ADMIN |   | |--------|--------|
|  RISK_ADMIN |   | |--------|--------|

### AccessManager Roles
| Role |Contract |
|----------|----------|
|  ACCESS_MANAGER_DEFAULT_ADMIN |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9), [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429) | |--------|--------|
|  HUB_DOMAIN_ADMIN_ROLE |   | |--------|--------|
|  HUB_CONFIGURATOR_ROLE |  [HubConfigurator](https://explore.tempo.xyz/address/0xBc4aF653F60Ca0be24AcB34A8738dFeA65c4d55E), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  HUB_FEE_MINTER_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  HUB_DEFICIT_ELIMINATOR_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  HUB_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429) | |--------|--------|
|  SPOKE_DOMAIN_ADMIN_ROLE |   | |--------|--------|
|  SPOKE_CONFIGURATOR_ROLE |  [SpokeConfigurator](https://explore.tempo.xyz/address/0x5c3ffB984c2eea678E0457f9F1403B8052caBb69), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  SPOKE_USER_POSITION_UPDATER_ROLE |  [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|
|  SPOKE_CONFIGURATOR_DOMAIN_ADMIN_ROLE |  [V4 Security Council Executor](https://explore.tempo.xyz/address/0x74516924b6385F7F2290c5d8edd809aFeAe88429), [V4 Security Council](https://explore.tempo.xyz/address/0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9) | |--------|--------|

